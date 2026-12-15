import { weddingData } from '../../data/weddingData';
import { useCountdown } from '../../hooks/useCountdown';

interface ClosingSceneProps {
  onReplay: () => void;
}

/**
 * Unified Screen 10 (Until we meet) & Screen 11 (Final Closing) using stage.jpg ONLY
 * as the full-bleed background, matching Screenshot 9.
 */
export function Countdown({}: Record<string, never>) {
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
    <div id="countdown" className="relative z-10 mx-auto max-w-md pt-24 pb-8 px-5 text-center">
      <h2 className="font-script text-[56px] sm:text-[68px] text-[#F7F0E8] leading-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.75)]">
        Until we meet
      </h2>

      {passed ? (
        <p className="mt-8 font-editorial text-2xl italic text-[#F3DCAE]">
          {weddingData.screen10Countdown.completedMessage}
        </p>
      ) : (
        <div className="mt-7 flex items-start justify-center gap-2 sm:gap-5">
          {parts.map((part, idx) => (
            <div key={part.label} className="flex items-start gap-2 sm:gap-5">
              <div className="flex flex-col items-center">
                <span className="font-title text-2xl sm:text-[42px] text-[#F3DCAE] tabular-nums leading-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                  {part.value}
                </span>
                <span className="mt-1.5 font-editorial text-[11px] sm:text-sm italic text-[#F7F0E8]/80">
                  {part.label}
                </span>
              </div>
              {idx < parts.length - 1 && (
                <span className="font-title text-xl sm:text-3xl text-[#D6B779]/75 leading-none pt-0.5 sm:pt-1">
                  :
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ClosingScene({ onReplay }: ClosingSceneProps) {
  return (
    <section
      aria-label="Until We Meet and Final Closing"
      className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#120D10]"
    >
      {/* stage.jpg ONLY as background for the Until We Meet & Closing page */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${weddingData.assets.stageCurtain})` }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, #120D10 0%, rgba(18, 13, 16, 0.15) 22%, rgba(18, 13, 16, 0.15) 78%, #120D10 100%)',
        }}
      />

      <Countdown />

      <footer className="relative z-10 mx-auto flex max-w-md flex-col items-center pt-4 pb-16 px-5 text-center">
        <p className="font-editorial text-base sm:text-lg italic text-[#F7F0E8]/85 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          {weddingData.screen11Closing.signOff}
        </p>

        <div className="mt-2 flex flex-col items-center">
          <span className="font-script text-[54px] sm:text-[66px] text-[#F7F0E8] leading-[0.95] drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]">
            {weddingData.couple.brideFirstName}
          </span>
          <span className="my-0.5 font-editorial text-2xl sm:text-3xl italic text-[#F3DCAE] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            &amp;
          </span>
          <span className="font-script text-[54px] sm:text-[66px] text-[#F7F0E8] leading-[0.95] drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]">
            {weddingData.couple.groomFirstName}
          </span>
        </div>

        <button
          type="button"
          onClick={onReplay}
          className="mt-12 font-sans-ui text-[10px] tracking-[0.24em] text-[#D6B779]/70 uppercase transition-colors hover:text-[#D6B779]"
        >
          {weddingData.screen11Closing.replayLabel}
        </button>

        <p className="mt-3 font-sans-ui text-[10px] tracking-[0.24em] text-[#D6B779]/70 uppercase">
          Powered by Versavinci
        </p>
      </footer>
    </section>
  );
}
