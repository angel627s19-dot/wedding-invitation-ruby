import { Baby, Camera, ChevronDown, Gift, PhoneCall } from 'lucide-react';
import { useState } from 'react';
import { weddingData, type WishCardItem } from '../../data/weddingData';

function WishIcon({ kind }: { kind: WishCardItem['icon'] }) {
  switch (kind) {
    case 'gifts':
      return <Gift className="h-5 w-5" />;
    case 'children':
      return <Baby className="h-5 w-5" />;
    case 'photos':
      return <Camera className="h-5 w-5" />;
    case 'contact':
      return <PhoneCall className="h-5 w-5" />;
  }
}

export function Wishes() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    weddingData.screen08Wishes.faqs[0]?.id ?? null
  );

  const { screen08Wishes } = weddingData;

  return (
    <section id="wishes" aria-label="A Few Wishes" className="relative bg-[#160206]">
      {/* Embossed Pearl Paper Section with Scalloped Lace Trims */}
      <div className="lace-edge-top" aria-hidden="true" />

      <div className="section-pearl relative">
        <div className="mx-auto max-w-4xl py-16 sm:py-24 px-5 sm:px-8">
          <div className="mb-12 flex flex-col items-center text-center">
            <span className="font-sans-ui text-[10px] tracking-[0.38em] text-[#9E102B] uppercase">
              THOUGHTFUL NOTES
            </span>
            <h2 className="mt-2 font-script text-5xl sm:text-7xl text-[#9E102B]">
              {screen08Wishes.heading}
            </h2>
            <div className="mt-4 h-px w-20 bg-gradient-to-r from-transparent via-[#D6B779] to-transparent" />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {screen08Wishes.items.map((item) => (
              <article
                key={item.id}
                className="ruby-paper-card group relative flex flex-col items-center rounded-xl px-7 py-8 text-center transition-transform duration-300 hover:-translate-y-1"
              >
                {/* Inner 1px ruby editorial border */}
                <div className="pointer-events-none absolute inset-2 rounded-lg border border-[#9E102B]/30" />

                <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#9E102B]/35 bg-[#F7F0E8] text-[#9E102B]">
                  <WishIcon kind={item.icon} />
                </div>

                <h3 className="relative z-10 mt-4 font-script text-4xl text-[#9E102B] leading-none">
                  {item.title}
                </h3>

                <div className="relative z-10 my-3 h-px w-12 bg-[#D6B779]" />

                <p className="relative z-10 font-editorial text-lg leading-relaxed text-[#3B0710]/90">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="lace-edge-bottom" aria-hidden="true" />

      {/* Subtle Night FAQ Strip */}
      {screen08Wishes.faqs.length > 0 && (
        <div className="bg-[#120D10] py-16 sm:py-20 px-5 sm:px-8">
          <div className="mx-auto max-w-2xl">
            <h3 className="text-center font-script text-4xl sm:text-5xl text-[#F7F0E8]">
              {screen08Wishes.faqHeading}
            </h3>

            <div className="mt-8 divide-y divide-[#D6B779]/25 border-y border-[#D6B779]/25">
              {screen08Wishes.faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-4">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="font-editorial text-lg sm:text-xl text-[#F7F0E8]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#D6B779] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 font-editorial text-base leading-relaxed text-[#F7F0E8]/75">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
