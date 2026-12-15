import { weddingData } from '../../data/weddingData';
import { useCountdown } from '../../hooks/useCountdown';

/**
 * Screen 10 Countdown — renders directly atop the unified crimson curtain stage
 * matching Screenshot 9 (inline colon-separated champagne gold numerals, no boxes).
 */
export function Countdown() {
  const { days, hours, minutes, seconds, passed } = useCountdown(
    weddingData.wedding.isoStartDateTime
  );

  const parts = [
    { label: 'days', value: String(days) },
    { label: 'hours', value: String(hours) },
    { label: 'minutes', value: String(minutes) },
    { label: 'seconds', value: String(seconds) },
  ];

  return (
    <section
      id="countdown"
      aria-label="Wedding Countdown"
      className="relative overflow-hidden bg-[#160206] pt-24 pb-10 px-5 text-center"
    >
      {/* Draped Crimson Curtain Background bridging smoothly into ClosingScene */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-top opacity-45"
        style={{ backgroundImage: `url(${weddingData.assets.velvetCurtain})` }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, #160206 0%, rgba(22, 2, 6, 0.25) 55%, rgba(22, 2, 6, 0.08) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-md">
        <h2 className="font-script text-[54px] sm:text-[64px] text-[#F7F0E8] leading-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.75)]">
          Until we meet
        </h2>

        {passed ? (
          <p className="mt-8 font-editorial text-2xl italic text-[#F3DCAE]">
            {weddingData.screen10Countdown.completedMessage}
          </p>
        ) : (
          <div className="mt-7 flex items-start justify-center gap-3 sm:gap-5">
            {parts.map((part, idx) => (
              <div key={part.label} className="flex items-start gap-3 sm:gap-5">
                <div className="flex flex-col items-center">
                  <span className="font-title text-3xl sm:text-[42px] text-[#F3DCAE] tabular-nums leading-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                    {part.value}
                  </span>
                  <span className="mt-1.5 font-editorial text-xs sm:text-sm italic text-[#F7F0E8]/75">
                    {part.label}
                  </span>
                </div>
                {idx < parts.length - 1 && (
                  <span className="font-title text-2xl sm:text-3xl text-[#D6B779]/70 leading-none pt-1">
                    :
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
