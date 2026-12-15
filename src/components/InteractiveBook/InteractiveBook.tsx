import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import { weddingData } from '../../data/weddingData';

gsap.registerPlugin(ScrollTrigger);

function formatIcsUtc(iso: string): string {
  const d = new Date(iso);
  return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function downloadWeddingIcs() {
  const { wedding, screen06Venue } = weddingData;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//The Ruby Hour//Luxury Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:ruby-hour-${wedding.dayNumber}-${Date.now()}@therubyhour.example`,
    `DTSTAMP:${formatIcsUtc(new Date().toISOString())}`,
    `DTSTART:${formatIcsUtc(wedding.isoStartDateTime)}`,
    `DTEND:${formatIcsUtc(wedding.isoEndDateTime)}`,
    `SUMMARY:${wedding.calendarSummary}`,
    `DESCRIPTION:${wedding.calendarDescription}`,
    `LOCATION:${screen06Venue.venueName}, ${screen06Venue.address}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${weddingData.couple.brideFirstName}-${weddingData.couple.groomFirstName}-Wedding.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

interface CalendarPage {
  month: string;
  year: string;
  offset: number;
  days: number;
  highlightDay?: number;
}

const CALENDAR_MONTHS: CalendarPage[] = [
  { month: 'February', year: '2027', offset: 0, days: 28 },
  { month: 'March', year: '2027', offset: 0, days: 31 },
  { month: 'April', year: '2027', offset: 3, days: 30 },
  { month: 'May', year: '2027', offset: 5, days: 31 },
  { month: 'June', year: '2027', offset: 1, days: 30, highlightDay: 12 },
];

function buildMonthGrid(offset: number, totalDays: number): Array<number | null> {
  const cells: Array<number | null> = [];
  for (let i = 0; i < offset; i++) cells.push(null);
  for (let d = 1; d <= totalDays; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function InteractiveBook() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollStep, setScrollStep] = useState(0);
  const [landed, setLanded] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setScrollStep(CALENDAR_MONTHS.length - 1);
      setLanded(true);
      return;
    }

    if (!sectionRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const progress = Math.max(0, Math.min(1, self.progress / 0.78));
        const nextStep = Math.min(
          CALENDAR_MONTHS.length - 1,
          Math.floor(progress * CALENDAR_MONTHS.length)
        );
        setScrollStep(nextStep);
        setLanded(progress >= 0.85);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <section
      id="save-the-date"
      ref={sectionRef}
      aria-label="Save the Date Scroll Calendar"
      className="section-velvet relative min-h-[185dvh]"
    >
      {/* Sticky viewport stage with responsive padding for 360px mobile, Duo, Tablet, and Desktop */}
      <div className="sticky top-0 flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 sm:px-6 pt-6 pb-20 sm:pt-10 sm:pb-28">
        <div className="relative z-10 mx-auto flex max-w-[380px] flex-col items-center text-center">
          <h2 className="font-script text-[48px] sm:text-[60px] text-[#F7F0E8] leading-none">
            Save the date
          </h2>
          <p className="mt-1.5 font-editorial text-sm sm:text-lg italic text-[#F7F0E8]/85">
            {weddingData.screen04Book.subheading}
          </p>

          {/* Velvet Desk Board with Pearl Necklace tucked cleanly behind lower-left corner */}
          <div className="relative mt-5 sm:mt-6 w-[268px] sm:w-[300px]">
            {/* Pearl Strand scaled & inset cleanly on narrow 360px phones */}
            <img
              src={weddingData.assets.pearlStrand}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -left-6 sm:-bottom-14 sm:-left-11 md:-left-14 z-0 h-36 w-20 sm:h-44 sm:w-28 object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]"
            />

            <div className="relative z-10 w-full rounded-lg border border-[#D6B779]/35 bg-[#190408]/95 p-3 pt-0 shadow-[0_28px_80px_rgba(0,0,0,0.85)]">
              <div className="flex h-9 sm:h-10 items-center justify-center border-b border-[#D6B779]/25">
                <span className="font-title text-[11px] tracking-[0.45em] pl-[0.45em] text-[#D6B779]">
                  {weddingData.couple.initialsDisplay}
                </span>
              </div>

              <div className="book-perspective relative h-[282px] sm:h-[305px] w-full overflow-hidden rounded-b">
                {[...CALENDAR_MONTHS].reverse().map((cal, revIdx) => {
                  const idx = CALENDAR_MONTHS.length - 1 - revIdx;
                  const isFinal = idx === CALENDAR_MONTHS.length - 1;
                  const flipped = !isFinal && scrollStep > idx;
                  const grid = buildMonthGrid(cal.offset, cal.days);

                  return (
                    <div
                      key={cal.month}
                      style={{
                        transformOrigin: '50% 0%',
                        transform: flipped ? 'rotateX(176deg)' : 'rotateX(0deg)',
                        opacity: flipped ? 0 : 1,
                        transition:
                          'transform 0.65s cubic-bezier(0.645, 0.045, 0.355, 1), opacity 0.32s ease 0.2s',
                        zIndex: 10 + (CALENDAR_MONTHS.length - idx),
                      }}
                      className="ruby-paper-card absolute inset-0 flex flex-col items-center justify-between px-5 py-5 text-center"
                    >
                      <div>
                        <h3 className="font-title text-3xl tracking-wide text-[#3B0710]">
                          {cal.month}
                        </h3>
                        <span className="mt-1 block font-sans-ui text-[10px] tracking-[0.42em] pl-[0.42em] text-[#9E102B]">
                          {cal.year}
                        </span>
                      </div>

                      <div className="w-full pb-1">
                        <div className="mb-2 grid grid-cols-7 font-sans-ui text-[10px] text-[#3B0710]/65">
                          <span>M</span>
                          <span>T</span>
                          <span>W</span>
                          <span>T</span>
                          <span>F</span>
                          <span className="text-[#9E102B]">S</span>
                          <span className="text-[#9E102B]">S</span>
                        </div>
                        <div className="grid grid-cols-7 gap-y-2 font-editorial text-[15px] text-[#3B0710]">
                          {grid.map((day, cIdx) => {
                            const isWeekend = cIdx % 7 >= 5;
                            const isWeddingDay = day !== null && day === cal.highlightDay;
                            return (
                              <div key={cIdx} className="relative flex h-7 items-center justify-center">
                                {day !== null && (
                                  <>
                                    <span
                                      className={
                                        isWeddingDay
                                          ? 'relative z-10 font-semibold text-[#9E102B]'
                                          : isWeekend
                                          ? 'text-[#9E102B]/80'
                                          : ''
                                      }
                                    >
                                      {day}
                                    </span>
                                    {isWeddingDay && (
                                      <svg
                                        viewBox="0 0 40 40"
                                        aria-hidden="true"
                                        className={`pointer-events-none absolute inset-0 m-auto h-7 w-7 text-[#9E102B] transition-all duration-700 ${
                                          landed ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                                        }`}
                                      >
                                        <path
                                          d="M20 4 C31 4, 37 11, 36 21 C35 31, 27 36, 18 35 C8 34, 4 27, 5 18 C6 9, 14 5, 22 6"
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="1.8"
                                          strokeLinecap="round"
                                        />
                                      </svg>
                                    )}
                                  </>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Landed Date Summary & Metallic Gold Add-to-Calendar Pill */}
          <div
            className={`mt-6 flex flex-col items-center transition-all duration-700 ${
              landed ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0 pointer-events-none'
            }`}
          >
            <p className="font-title text-lg sm:text-xl tracking-wide text-[#F3DCAE]">
              {weddingData.wedding.displayDate}
            </p>
            <p className="mt-1 font-editorial text-sm italic text-[#F7F0E8]/85">
              welcome drinks at {weddingData.wedding.welcomeTime.toLowerCase()}
            </p>

            <button
              type="button"
              onClick={downloadWeddingIcs}
              className="mt-3.5 rounded-full px-8 py-2.5 font-sans-ui text-xs font-medium tracking-[0.08em] text-[#2A0409] shadow-[0_10px_28px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.55)] transition-transform duration-300 hover:scale-[1.02]"
              style={{
                background: 'linear-gradient(135deg, #f3dcae 0%, #d6b779 55%, #b58d4b 100%)',
              }}
            >
              {weddingData.screen04Book.calendarButtonLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
