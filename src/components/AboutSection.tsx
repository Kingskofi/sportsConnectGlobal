import { useState } from 'react';
import { siteContent } from '../content/siteContent';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

export function AboutSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#F8FAFC] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <Reveal className="mb-12 sm:mb-16">
          <div id="about-heading">
            <SectionHeader
              kicker={siteContent.about.kicker}
              heading={siteContent.about.heading}
              theme="light"
            />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Architectural image frame */}
            <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[420px] bg-[#0A1628] border border-slate-200 overflow-hidden">
              {!imageFailed ? (
                <img
                  src={siteContent.about.imageSrc}
                  alt={siteContent.about.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
                />
              ) : (
                <div className="w-full h-full min-h-[300px] bg-gradient-to-br from-[#0A1628] to-[#1A3359] flex items-end p-8">
                  <p className="font-display text-3xl font-bold text-white">
                    {siteContent.about.heading}
                  </p>
                </div>
              )}
            </div>

            {/* Core Values Grid */}
            <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-slate-200 p-6 sm:p-8 lg:p-10">
              <div className="mb-6">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-600">
                  {siteContent.about.valuesHeading}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-slate-200 flex-1">
                {siteContent.about.values.map((value, idx) => {
                  const isLastOdd =
                    idx === siteContent.about.values.length - 1 &&
                    siteContent.about.values.length % 2 === 1;
                  return (
                    <div
                      key={value.number}
                      className={`p-5 sm:p-6 border-r border-b border-slate-200 flex flex-col justify-between gap-4 bg-white hover:bg-[#0A1628] hover:text-white group transition-colors duration-150 ${
                        isLastOdd ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <span className="font-mono text-xs tabular-nums text-slate-500 group-hover:text-[#C8F930] transition-colors duration-150">
                        {value.number}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A1628] group-hover:text-white transition-colors duration-150">
                        {value.title}
                      </h3>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
