import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Check, Edit3, Info, Loader2, Sparkles } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { weddingData } from '../../data/weddingData';
import {
  getSavedDemoSelfRecord,
  isRsvpDemoMode,
  submitRsvp,
  updateRsvp,
  type AttendanceStatus,
  type RsvpPayload,
  type RsvpResponseRecord,
} from '../../services/rsvpService';

interface FormErrors {
  fullName?: string;
  attendance?: string;
  guestCount?: string;
  selectedMoments?: string;
}

export function RSVP() {
  const demoMode = isRsvpDemoMode();
  const { screen09Rsvp } = weddingData;

  const [savedRecord, setSavedRecord] = useState<RsvpResponseRecord | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const [fullName, setFullName] = useState('');
  const [attendance, setAttendance] = useState<AttendanceStatus | ''>('');
  const [partnerName, setPartnerName] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  const [mealPreference, setMealPreference] = useState(screen09Rsvp.mealOptions[0] ?? '');
  const [dietaryRequirements, setDietaryRequirements] = useState('');
  const [drinkPreference, setDrinkPreference] = useState(screen09Rsvp.drinkOptions[0] ?? '');
  const [songRequest, setSongRequest] = useState('');
  const [personalMessage, setPersonalMessage] = useState('');
  const [selectedMoments, setSelectedMoments] = useState<string[]>(
    screen09Rsvp.momentOptions.map((m) => m.id)
  );

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  // Restore guest's own response in Demo Mode so they can view/edit only their own card
  useEffect(() => {
    if (!demoMode) return;
    const prev = getSavedDemoSelfRecord();
    if (prev) {
      setSavedRecord(prev);
    }
  }, [demoMode]);

  const populateFormFromRecord = (rec: RsvpResponseRecord) => {
    setFullName(rec.fullName);
    setAttendance(rec.attendance);
    setPartnerName(rec.partnerName);
    setGuestCount(rec.guestCount || 1);
    setMealPreference(rec.mealPreference || screen09Rsvp.mealOptions[0] || '');
    setDietaryRequirements(rec.dietaryRequirements);
    setDrinkPreference(rec.drinkPreference || screen09Rsvp.drinkOptions[0] || '');
    setSongRequest(rec.songRequest);
    setPersonalMessage(rec.personalMessage);
    setSelectedMoments(
      rec.selectedMoments.length > 0
        ? rec.selectedMoments
        : screen09Rsvp.momentOptions.map((m) => m.id)
    );
  };

  const toggleMoment = (id: string) => {
    setSelectedMoments((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    if (errors.selectedMoments) setErrors((e) => ({ ...e, selectedMoments: undefined }));
  };

  const showAttendingFields = attendance !== 'no';

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!attendance) {
      next.attendance = 'Please select your attendance response.';
    }
    if (attendance !== 'no' && (guestCount < 1 || guestCount > screen09Rsvp.maxGuests)) {
      next.guestCount = `Accompanying guests must be between 1 and ${screen09Rsvp.maxGuests}.`;
    }
    if (attendance === 'yes' && selectedMoments.length === 0) {
      next.selectedMoments = 'Please select at least one moment you plan to attend.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validate() || !attendance) return;

    setSubmitting(true);
    const payload: RsvpPayload = {
      fullName: fullName.trim(),
      attendance,
      partnerName: showAttendingFields ? partnerName.trim() : '',
      guestCount: showAttendingFields ? guestCount : 0,
      mealPreference: showAttendingFields ? mealPreference : '',
      dietaryRequirements: showAttendingFields ? dietaryRequirements.trim() : '',
      drinkPreference: showAttendingFields ? drinkPreference : '',
      songRequest: showAttendingFields ? songRequest.trim() : '',
      personalMessage: personalMessage.trim(),
      selectedMoments: showAttendingFields ? selectedMoments : [],
    };

    try {
      const result =
        isEditing && savedRecord?.responseToken
          ? await updateRsvp({ ...payload, responseToken: savedRecord.responseToken })
          : await submitRsvp(payload);
      setSavedRecord(result);
      setIsEditing(false);
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : 'Unable to submit your response right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = () => {
    if (!savedRecord) return;
    populateFormFromRecord(savedRecord);
    setServerError(null);
    setIsEditing(true);
  };

  return (
    <section
      id="rsvp"
      aria-label="RSVP Guest Response"
      className="section-velvet relative overflow-hidden py-24 sm:py-32 px-4 sm:px-8"
    >
      <div className="relative z-10 mx-auto max-w-2xl">
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="font-sans-ui text-[10px] tracking-[0.38em] text-[#D6B779] uppercase">
            GUEST REPLY
          </span>
          <h2 className="mt-2 font-script text-5xl sm:text-7xl text-[#F7F0E8]">
            {screen09Rsvp.heading}
          </h2>
          <p className="mt-1 font-editorial text-lg sm:text-xl italic text-[#F7F0E8]/85">
            {screen09Rsvp.subheading}
          </p>
          <p className="mt-2 font-sans-ui text-[11px] tracking-[0.22em] text-[#D6B779] uppercase">
            {screen09Rsvp.deadline}
          </p>
        </div>

        {/* Velvet Keepsake Ticket Confirmation Card */}
        {savedRecord && !isEditing ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-2xl border border-[#D6B779]/55 bg-[#321018] p-7 sm:p-10 text-center shadow-[0_28px_80px_rgba(0,0,0,0.8)]"
            style={{
              backgroundImage: `linear-gradient(155deg, rgba(104,19,38,0.68) 0%, rgba(18,13,16,0.92) 100%), url(${weddingData.assets.velvetBackdrop})`,
              backgroundSize: 'cover',
            }}
          >
            <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#D6B779]/35" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D6B779]/65 bg-[#500817] text-[#D6B779]">
                <Sparkles className="h-5 w-5" />
              </div>

              <span className="mt-4 font-sans-ui text-[10px] tracking-[0.32em] text-[#D6B779] uppercase">
                {savedRecord.isDemoMode
                  ? 'Demo Mode · Local Confirmation'
                  : 'RSVP Recorded · Velvet Keepsake'}
              </span>

              <h3 className="mt-2 font-script text-4xl sm:text-5xl text-[#F7F0E8]">
                {savedRecord.fullName}
              </h3>

              {savedRecord.partnerName && (
                <p className="mt-1 font-editorial text-lg italic text-[#C99491]">
                  &amp; {savedRecord.partnerName}
                </p>
              )}

              <div className="my-5 h-px w-20 bg-[#D6B779]/55" />

              <div className="grid w-full max-w-md grid-cols-2 gap-4 text-left text-sm">
                <div className="rounded-lg border border-[#D6B779]/25 bg-[#120D10]/55 p-3.5">
                  <span className="block font-sans-ui text-[10px] tracking-[0.2em] text-[#D6B779] uppercase">
                    Response
                  </span>
                  <span className="mt-1 block font-editorial text-base text-[#F7F0E8]">
                    {savedRecord.attendance === 'yes'
                      ? 'Yes, with pleasure'
                      : savedRecord.attendance === 'no'
                      ? "Sadly, can't come"
                      : 'Replying a little later'}
                  </span>
                </div>

                <div className="rounded-lg border border-[#D6B779]/25 bg-[#120D10]/55 p-3.5">
                  <span className="block font-sans-ui text-[10px] tracking-[0.2em] text-[#D6B779] uppercase">
                    Party Size
                  </span>
                  <span className="mt-1 block font-editorial text-base text-[#F7F0E8]">
                    {savedRecord.attendance === 'no'
                      ? '0 Guests'
                      : `${savedRecord.guestCount} ${savedRecord.guestCount === 1 ? 'Guest' : 'Guests'}`}
                  </span>
                </div>

                {savedRecord.attendance !== 'no' && savedRecord.selectedMoments.length > 0 && (
                  <div className="col-span-2 rounded-lg border border-[#D6B779]/25 bg-[#120D10]/55 p-3.5">
                    <span className="block font-sans-ui text-[10px] tracking-[0.2em] text-[#D6B779] uppercase">
                      Attending Moments
                    </span>
                    <span className="mt-1 block font-editorial text-base text-[#F7F0E8]">
                      {savedRecord.selectedMoments
                        .map(
                          (id) =>
                            screen09Rsvp.momentOptions.find((m) => m.id === id)?.label || id
                        )
                        .join(' · ')}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={startEdit}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D6B779]/65 px-6 py-2.5 font-sans-ui text-xs tracking-[0.2em] text-[#D6B779] uppercase transition-all hover:bg-[#D6B779]/15"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>Edit My Response</span>
                </button>
                {savedRecord.isDemoMode && (
                  <button
                    type="button"
                    onClick={() => {
                      try {
                        localStorage.removeItem('ruby_hour_rsvp_demo_self_record');
                        localStorage.removeItem('ruby_hour_rsvp_token');
                      } catch {
                        // Ignore
                      }
                      setSavedRecord(null);
                      setIsEditing(false);
                      setFullName('');
                      setAttendance('');
                      setPartnerName('');
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D6B779]/30 px-5 py-2.5 font-sans-ui text-xs tracking-[0.18em] text-[#F7F0E8]/75 uppercase transition-all hover:border-[#D6B779]/60 hover:text-[#F7F0E8]"
                  >
                    <span>Reset Demo</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ) : (
          /* Luxury Paper Stationery RSVP Form */
          <div className="ruby-paper-card relative rounded-2xl p-6 sm:p-10">
            <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#9E102B]/30" />

            {demoMode && (
              <div className="relative z-10 mb-6 flex items-start gap-2.5 rounded-lg border border-[#9E102B]/30 bg-[#9E102B]/5 p-3.5 text-left">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9E102B]" />
                <p className="font-sans-ui text-xs leading-relaxed text-[#3B0710]/85">
                  <strong className="font-semibold text-[#9E102B]">Demo Mode Active:</strong> No
                  PHP/MySQL endpoint is configured yet. Your response will be validated and previewed
                  locally; set <code className="text-[#9E102B]">VITE_RSVP_API_BASE</code> to connect{' '}
                  <code className="text-[#9E102B]">backend/api/submit-rsvp.php</code>.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="relative z-10 space-y-6">
              {/* 1. Full Name */}
              <div>
                <label
                  htmlFor="rsvp-full-name"
                  className="block font-sans-ui text-[10px] font-medium tracking-[0.26em] text-[#9E102B] uppercase"
                >
                  1. Your Full Name *
                </label>
                <input
                  id="rsvp-full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                  }}
                  placeholder="Lady Evelyn Montgomery"
                  className="mt-1.5 w-full border-b border-[#9E102B]/35 bg-transparent py-2 font-editorial text-xl text-[#3B0710] placeholder:text-[#3B0710]/35 focus:border-[#9E102B] focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1 font-sans-ui text-xs text-[#9E102B]">{errors.fullName}</p>
                )}
              </div>

              {/* 2. Attendance Confirmation */}
              <div>
                <span className="block font-sans-ui text-[10px] font-medium tracking-[0.26em] text-[#9E102B] uppercase">
                  2. Attendance Confirmation *
                </span>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {(
                    [
                      { value: 'yes', label: 'Yes, with pleasure.' },
                      { value: 'no', label: "Sadly, I can't come." },
                      { value: 'maybe', label: "I'll reply a little later." },
                    ] as const
                  ).map((opt) => {
                    const active = attendance === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setAttendance(opt.value);
                          if (errors.attendance) setErrors((p) => ({ ...p, attendance: undefined }));
                        }}
                        className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left font-editorial text-base transition-all ${
                          active
                            ? 'border-[#9E102B] bg-[#9E102B] text-[#F7F0E8] shadow-sm'
                            : 'border-[#9E102B]/25 bg-white/50 text-[#3B0710] hover:border-[#9E102B]/60'
                        }`}
                      >
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            active ? 'border-[#F7F0E8] bg-[#F7F0E8]' : 'border-[#9E102B]/45'
                          }`}
                        >
                          {active && <span className="h-2 w-2 rounded-full bg-[#9E102B]" />}
                        </span>
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
                {errors.attendance && (
                  <p className="mt-1.5 font-sans-ui text-xs text-[#9E102B]">{errors.attendance}</p>
                )}
              </div>

              {/* Conditional Fields for Attending / Undecided Guests */}
              <AnimatePresence initial={false}>
                {showAttendingFields && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-6 overflow-hidden"
                  >
                    {/* 3 & 4: Partner Name + Guest Count */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="rsvp-partner"
                          className="block font-sans-ui text-[10px] font-medium tracking-[0.26em] text-[#9E102B] uppercase"
                        >
                          3. Partner’s Full Name
                        </label>
                        <input
                          id="rsvp-partner"
                          type="text"
                          value={partnerName}
                          onChange={(e) => setPartnerName(e.target.value)}
                          placeholder="Optional"
                          className="mt-1.5 w-full border-b border-[#9E102B]/35 bg-transparent py-2 font-editorial text-xl text-[#3B0710] placeholder:text-[#3B0710]/35 focus:border-[#9E102B] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="rsvp-guest-count"
                          className="block font-sans-ui text-[10px] font-medium tracking-[0.26em] text-[#9E102B] uppercase"
                        >
                          4. Accompanying Guests
                        </label>
                        <select
                          id="rsvp-guest-count"
                          value={guestCount}
                          onChange={(e) => setGuestCount(Number(e.target.value))}
                          className="mt-1.5 w-full border-b border-[#9E102B]/35 bg-transparent py-2 font-editorial text-xl text-[#3B0710] focus:border-[#9E102B] focus:outline-none"
                        >
                          {Array.from({ length: screen09Rsvp.maxGuests }, (_, i) => i + 1).map(
                            (n) => (
                              <option key={n} value={n}>
                                {n} {n === 1 ? 'Guest' : 'Guests'}
                              </option>
                            )
                          )}
                        </select>
                        {errors.guestCount && (
                          <p className="mt-1 font-sans-ui text-xs text-[#9E102B]">
                            {errors.guestCount}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* 5 & 7: Main Course + Drink Preference */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="rsvp-meal"
                          className="block font-sans-ui text-[10px] font-medium tracking-[0.26em] text-[#9E102B] uppercase"
                        >
                          5. Main Course Preference
                        </label>
                        <select
                          id="rsvp-meal"
                          value={mealPreference}
                          onChange={(e) => setMealPreference(e.target.value)}
                          className="mt-1.5 w-full border-b border-[#9E102B]/35 bg-transparent py-2 font-editorial text-lg text-[#3B0710] focus:border-[#9E102B] focus:outline-none"
                        >
                          {screen09Rsvp.mealOptions.map((meal) => (
                            <option key={meal} value={meal}>
                              {meal}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="rsvp-drink"
                          className="block font-sans-ui text-[10px] font-medium tracking-[0.26em] text-[#9E102B] uppercase"
                        >
                          7. What Would You Like to Drink?
                        </label>
                        <select
                          id="rsvp-drink"
                          value={drinkPreference}
                          onChange={(e) => setDrinkPreference(e.target.value)}
                          className="mt-1.5 w-full border-b border-[#9E102B]/35 bg-transparent py-2 font-editorial text-lg text-[#3B0710] focus:border-[#9E102B] focus:outline-none"
                        >
                          {screen09Rsvp.drinkOptions.map((drink) => (
                            <option key={drink} value={drink}>
                              {drink}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* 6 & 8: Dietary + Song */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="rsvp-dietary"
                          className="block font-sans-ui text-[10px] font-medium tracking-[0.26em] text-[#9E102B] uppercase"
                        >
                          6. Allergies or Dietary Requirements
                        </label>
                        <input
                          id="rsvp-dietary"
                          type="text"
                          value={dietaryRequirements}
                          onChange={(e) => setDietaryRequirements(e.target.value)}
                          placeholder="e.g., Nut-free, Gluten-free"
                          className="mt-1.5 w-full border-b border-[#9E102B]/35 bg-transparent py-2 font-editorial text-lg text-[#3B0710] placeholder:text-[#3B0710]/35 focus:border-[#9E102B] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="rsvp-song"
                          className="block font-sans-ui text-[10px] font-medium tracking-[0.26em] text-[#9E102B] uppercase"
                        >
                          8. A Song That Gets You Dancing
                        </label>
                        <input
                          id="rsvp-song"
                          type="text"
                          value={songRequest}
                          onChange={(e) => setSongRequest(e.target.value)}
                          placeholder="Track & artist"
                          className="mt-1.5 w-full border-b border-[#9E102B]/35 bg-transparent py-2 font-editorial text-lg text-[#3B0710] placeholder:text-[#3B0710]/35 focus:border-[#9E102B] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* 10. Moments Checkboxes */}
                    <div>
                      <span className="block font-sans-ui text-[10px] font-medium tracking-[0.26em] text-[#9E102B] uppercase">
                        10. Which Moments Will You Attend?
                      </span>
                      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {screen09Rsvp.momentOptions.map((moment) => {
                          const checked = selectedMoments.includes(moment.id);
                          return (
                            <button
                              key={moment.id}
                              type="button"
                              onClick={() => toggleMoment(moment.id)}
                              className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left transition-all ${
                                checked
                                  ? 'border-[#9E102B] bg-[#9E102B]/10 text-[#3B0710]'
                                  : 'border-[#9E102B]/25 bg-white/40 text-[#3B0710]/70'
                              }`}
                            >
                              <span
                                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded ${
                                  checked
                                    ? 'bg-[#9E102B] text-[#F7F0E8]'
                                    : 'border border-[#9E102B]/40'
                                }`}
                              >
                                {checked && <Check className="h-3 w-3" />}
                              </span>
                              <div>
                                <span className="block font-editorial text-base leading-none">
                                  {moment.label}
                                </span>
                                <span className="font-sans-ui text-[10px] text-[#9E102B]/75">
                                  {moment.time}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                      {errors.selectedMoments && (
                        <p className="mt-1.5 font-sans-ui text-xs text-[#9E102B]">
                          {errors.selectedMoments}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 9. Note for the Couple */}
              <div>
                <label
                  htmlFor="rsvp-note"
                  className="block font-sans-ui text-[10px] font-medium tracking-[0.26em] text-[#9E102B] uppercase"
                >
                  9. A Note for the Couple
                </label>
                <textarea
                  id="rsvp-note"
                  rows={2}
                  value={personalMessage}
                  onChange={(e) => setPersonalMessage(e.target.value)}
                  placeholder="Share a warm message or blessing..."
                  className="mt-1.5 w-full border-b border-[#9E102B]/35 bg-transparent py-2 font-editorial text-lg text-[#3B0710] placeholder:text-[#3B0710]/35 focus:border-[#9E102B] focus:outline-none"
                />
              </div>

              {serverError && (
                <div className="flex items-start gap-2.5 rounded-lg border border-[#9E102B] bg-[#9E102B]/10 p-3.5 text-[#9E102B]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <p className="font-sans-ui text-xs leading-relaxed">{serverError}</p>
                </div>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#9E102B] px-7 py-3.5 font-sans-ui text-xs font-medium tracking-[0.22em] text-[#F7F0E8] uppercase shadow-[0_10px_28px_rgba(158,16,43,0.38)] transition-all hover:bg-[#681326] disabled:opacity-60"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>{isEditing ? 'Update My Response' : 'Send RSVP'}</span>
                </button>

                {isEditing && (
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="rounded-full border border-[#9E102B]/40 px-6 py-3.5 font-sans-ui text-xs tracking-[0.18em] text-[#9E102B] uppercase hover:bg-[#9E102B]/10"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
