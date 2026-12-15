import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { weddingConfig } from '../config/weddingConfig';

type AttendanceChoice = 'accept' | 'decline' | '';

interface FormState {
  guestName: string;
  phoneNumber: string;
  guestCount: number;
  attendance: AttendanceChoice;
  dietaryPreferences: string;
  message: string;
}

interface FormErrors {
  guestName?: string;
  phoneNumber?: string;
  attendance?: string;
  guestCount?: string;
}

export function Experience10RSVP() {
  const isDemoMode = !weddingConfig.rsvp.endpoint.trim();

  const [form, setForm] = useState<FormState>({
    guestName: '',
    phoneNumber: '',
    guestCount: 2,
    attendance: '',
    dietaryPreferences: weddingConfig.rsvp.dietaryOptions[0] ?? 'No Restrictions',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    status: 'success' | 'error';
    message: string;
    demo?: boolean;
  } | null>(null);

  const validate = (nextAttendance?: AttendanceChoice): boolean => {
    const activeAttendance = nextAttendance ?? form.attendance;
    const nextErrors: FormErrors = {};

    if (form.guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter your full name.';
    }
    const digitsOnly = form.phoneNumber.replace(/[^\d+]/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phoneNumber = 'Please enter a valid contact phone number.';
    }
    if (!activeAttendance) {
      nextErrors.attendance = 'Please choose Joyfully Accept or Regretfully Decline.';
    }
    if (
      activeAttendance === 'accept' &&
      (form.guestCount < 1 || form.guestCount > weddingConfig.rsvp.maxGuests)
    ) {
      nextErrors.guestCount = `Please select between 1 and ${weddingConfig.rsvp.maxGuests} guests.`;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submitRsvp = async (choice: 'accept' | 'decline') => {
    setForm((prev) => ({ ...prev, attendance: choice }));
    setSubmitResult(null);

    if (!validate(choice)) return;

    setSubmitting(true);
    const payload = {
      guestName: form.guestName.trim(),
      phoneNumber: form.phoneNumber.trim(),
      guestCount: choice === 'decline' ? 0 : form.guestCount,
      attendance: choice,
      dietaryPreferences: choice === 'decline' ? 'N/A' : form.dietaryPreferences,
      message: form.message.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      if (isDemoMode) {
        // Explicit local demo mode when no backend endpoint is configured
        await new Promise((resolve) => setTimeout(resolve, 800));
        try {
          const existing = JSON.parse(localStorage.getItem('luxury_wedding_demo_rsvps') || '[]');
          existing.push(payload);
          localStorage.setItem('luxury_wedding_demo_rsvps', JSON.stringify(existing));
        } catch {
          // Ignore storage quota issues in restricted browsers
        }

        setSubmitResult({
          status: 'success',
          demo: true,
          message:
            choice === 'accept'
              ? `Demo confirmation saved locally for ${payload.guestName} (${payload.guestCount} guest${payload.guestCount > 1 ? 's' : ''}).`
              : `Demo decline noted locally for ${payload.guestName}. Thank you for letting us know.`,
        });
      } else {
        const response = await fetch(weddingConfig.rsvp.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        const data = await response.json().catch(() => null);
        if (!response.ok || (data && data.ok === false)) {
          throw new Error(
            data?.error || `Server responded with status ${response.status}. Please try again.`
          );
        }

        setSubmitResult({
          status: 'success',
          demo: false,
          message:
            data?.message ||
            (choice === 'accept'
              ? `Thank you, ${payload.guestName}. We look forward to celebrating with you!`
              : `Thank you for responding, ${payload.guestName}. You will be warmly missed.`),
        });
      }
    } catch (err) {
      setSubmitResult({
        status: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to submit your RSVP at the moment. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const choice = form.attendance || 'accept';
    void submitRsvp(choice);
  };

  return (
    <section
      id="rsvp"
      aria-label="Wedding RSVP"
      className="relative overflow-hidden bg-[#45070F] py-24 sm:py-32 px-5 sm:px-8"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-35 mix-blend-multiply"
        style={{ backgroundImage: `url(${weddingConfig.assets.velvetBackdrop})` }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(162, 13, 37, 0.25) 0%, rgba(69, 7, 15, 0.85) 55%, rgba(16, 12, 12, 0.98) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        <div className="mb-12 flex flex-col items-center text-center">
          <span className="font-sans-clean text-[11px] tracking-[0.38em] text-[#D6B77A] uppercase">
            {weddingConfig.rsvp.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-normal tracking-[0.08em] text-[#F5EBDD]">
            {weddingConfig.rsvp.heading}
          </h2>
          <p className="mt-4 max-w-lg font-editorial text-lg italic text-[#F5EBDD]/80">
            {weddingConfig.rsvp.subheading}
          </p>
          <p className="mt-2 font-sans-clean text-xs tracking-[0.24em] text-[#D6B77A]/85 uppercase">
            {weddingConfig.rsvp.deadline}
          </p>
          <div className="mt-6 h-px w-28 bg-gradient-to-r from-transparent via-[#D6B77A] to-transparent" />
        </div>

        <div className="luxury-card-surface relative rounded-2xl border border-[#D6B77A]/40 p-6 sm:p-10">
          <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#D6B77A]/15" />

          {isDemoMode && (
            <div className="relative z-10 mb-7 flex items-start gap-3 rounded-xl border border-[#D6B77A]/35 bg-[#100C0C]/65 px-4 py-3 text-left">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B77A]" />
              <p className="font-sans-clean text-xs leading-relaxed text-[#F5EBDD]/80">
                <strong className="font-medium text-[#D6B77A]">Demo Mode Active:</strong> No
                backend endpoint is currently configured. Submissions are validated and previewed
                locally; connect <code className="text-[#D6B77A]">api/rsvp.php</code> or{' '}
                <code className="text-[#D6B77A]">VITE_RSVP_ENDPOINT</code> for live database storage.
              </p>
            </div>
          )}

          <form onSubmit={handleFormSubmit} noValidate className="relative z-10 space-y-6">
            {/* Guest Name & Phone */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="block font-sans-clean text-[11px] tracking-[0.24em] text-[#D6B77A] uppercase"
                >
                  Guest Name *
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  value={form.guestName}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, guestName: e.target.value }));
                    if (errors.guestName) setErrors((p) => ({ ...p, guestName: undefined }));
                  }}
                  placeholder="Lady Evelyn Montgomery"
                  className="mt-2 w-full rounded-lg border border-[#D6B77A]/30 bg-[#100C0C]/65 px-4 py-3 font-editorial text-lg text-[#F5EBDD] placeholder:text-[#F5EBDD]/30 focus:border-[#D6B77A] focus:outline-none focus:ring-1 focus:ring-[#D6B77A]/50"
                />
                {errors.guestName && (
                  <p className="mt-1.5 text-xs text-[#C58F83]">{errors.guestName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="rsvp-phone"
                  className="block font-sans-clean text-[11px] tracking-[0.24em] text-[#D6B77A] uppercase"
                >
                  Phone Number *
                </label>
                <input
                  id="rsvp-phone"
                  type="tel"
                  required
                  value={form.phoneNumber}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, phoneNumber: e.target.value }));
                    if (errors.phoneNumber) setErrors((p) => ({ ...p, phoneNumber: undefined }));
                  }}
                  placeholder="+1 (555) 234-5678"
                  className="mt-2 w-full rounded-lg border border-[#D6B77A]/30 bg-[#100C0C]/65 px-4 py-3 font-editorial text-lg text-[#F5EBDD] placeholder:text-[#F5EBDD]/30 focus:border-[#D6B77A] focus:outline-none focus:ring-1 focus:ring-[#D6B77A]/50"
                />
                {errors.phoneNumber && (
                  <p className="mt-1.5 text-xs text-[#C58F83]">{errors.phoneNumber}</p>
                )}
              </div>
            </div>

            {/* Number of Guests & Dietary Preferences */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="rsvp-guests"
                  className="block font-sans-clean text-[11px] tracking-[0.24em] text-[#D6B77A] uppercase"
                >
                  Number of Guests
                </label>
                <select
                  id="rsvp-guests"
                  value={form.guestCount}
                  onChange={(e) => setForm((p) => ({ ...p, guestCount: Number(e.target.value) }))}
                  className="mt-2 w-full rounded-lg border border-[#D6B77A]/30 bg-[#17090C] px-4 py-3 font-editorial text-lg text-[#F5EBDD] focus:border-[#D6B77A] focus:outline-none focus:ring-1 focus:ring-[#D6B77A]/50"
                >
                  {Array.from({ length: weddingConfig.rsvp.maxGuests }, (_, i) => i + 1).map(
                    (num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    )
                  )}
                </select>
                {errors.guestCount && (
                  <p className="mt-1.5 text-xs text-[#C58F83]">{errors.guestCount}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="rsvp-dietary"
                  className="block font-sans-clean text-[11px] tracking-[0.24em] text-[#D6B77A] uppercase"
                >
                  Dietary Preferences
                </label>
                <select
                  id="rsvp-dietary"
                  value={form.dietaryPreferences}
                  onChange={(e) => setForm((p) => ({ ...p, dietaryPreferences: e.target.value }))}
                  className="mt-2 w-full rounded-lg border border-[#D6B77A]/30 bg-[#17090C] px-4 py-3 font-editorial text-lg text-[#F5EBDD] focus:border-[#D6B77A] focus:outline-none focus:ring-1 focus:ring-[#D6B77A]/50"
                >
                  {weddingConfig.rsvp.dietaryOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Optional Message */}
            <div>
              <label
                htmlFor="rsvp-message"
                className="block font-sans-clean text-[11px] tracking-[0.24em] text-[#D6B77A] uppercase"
              >
                Wishes or Notes (Optional)
              </label>
              <textarea
                id="rsvp-message"
                rows={3}
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                placeholder="Share a warm wish, song request, or dietary note..."
                className="mt-2 w-full rounded-lg border border-[#D6B77A]/30 bg-[#100C0C]/65 px-4 py-3 font-editorial text-lg text-[#F5EBDD] placeholder:text-[#F5EBDD]/30 focus:border-[#D6B77A] focus:outline-none focus:ring-1 focus:ring-[#D6B77A]/50"
              />
            </div>

            {/* Attendance Confirmation Buttons */}
            <div>
              <span className="block font-sans-clean text-[11px] tracking-[0.24em] text-[#D6B77A] uppercase mb-3">
                Attendance Confirmation *
              </span>
              {errors.attendance && (
                <p className="mb-2 text-xs text-[#C58F83]">{errors.attendance}</p>
              )}

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => void submitRsvp('accept')}
                  className={`flex items-center justify-center gap-2.5 rounded-full border px-6 py-3.5 font-display text-xs tracking-[0.22em] uppercase transition-all duration-300 disabled:opacity-60 ${
                    form.attendance === 'accept'
                      ? 'border-[#D6B77A] bg-gradient-to-r from-[#A20D25] to-[#790E1C] text-[#F5EBDD] shadow-[0_0_28px_rgba(214,183,122,0.35)]'
                      : 'border-[#D6B77A]/60 bg-[#790E1C]/65 text-[#F5EBDD] hover:border-[#D6B77A] hover:bg-[#790E1C]'
                  }`}
                >
                  {submitting && form.attendance === 'accept' ? (
                    <Loader2 className="h-4 w-4 animate-spin text-[#D6B77A]" />
                  ) : (
                    <Send className="h-3.5 w-3.5 text-[#D6B77A]" />
                  )}
                  <span>JOYFULLY ACCEPT</span>
                </button>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => void submitRsvp('decline')}
                  className={`flex items-center justify-center gap-2.5 rounded-full border px-6 py-3.5 font-display text-xs tracking-[0.22em] uppercase transition-all duration-300 disabled:opacity-60 ${
                    form.attendance === 'decline'
                      ? 'border-[#C58F83] bg-[#100C0C] text-[#F5EBDD]'
                      : 'border-[#D6B77A]/30 bg-[#100C0C]/55 text-[#F5EBDD]/80 hover:border-[#C58F83] hover:text-[#F5EBDD]'
                  }`}
                >
                  {submitting && form.attendance === 'decline' && (
                    <Loader2 className="h-4 w-4 animate-spin text-[#C58F83]" />
                  )}
                  <span>REGRETFULLY DECLINE</span>
                </button>
              </div>
            </div>
          </form>

          {/* Status Feedback */}
          <AnimatePresence>
            {submitResult && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                role="status"
                className={`relative z-10 mt-6 flex items-start gap-3 rounded-xl border px-5 py-4 ${
                  submitResult.status === 'success'
                    ? 'border-[#D6B77A]/55 bg-[#100C0C]/85 text-[#F5EBDD]'
                    : 'border-[#A20D25] bg-[#45070F]/80 text-[#F5EBDD]'
                }`}
              >
                {submitResult.status === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D6B77A]" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C58F83]" />
                )}
                <div>
                  <p className="font-editorial text-lg leading-snug">{submitResult.message}</p>
                  {submitResult.demo && (
                    <p className="mt-1 font-sans-clean text-[11px] tracking-[0.16em] text-[#D6B77A]/85 uppercase">
                      Demo Mode · Local Preview Recorded
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
