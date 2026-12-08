import { siteContent } from '../content/siteContent';
import { Reveal } from './Reveal';

export function VisionMission() {
  return (
    <section
      aria-labelledby="vision-mission-heading"
      className="bg-white border-b border-slate-200"
    >
      <h2 id="vision-mission-heading" className="sr-only">
        {siteContent.visionMission.heading}
      </h2>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 border border-slate-200">
            {/* Vision Column */}
            <div className="p-8 sm:p-12 lg:p-14 bg-[#F8FAFC] border-b md:border-b-0 md:border-r border-slate-200 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-600 mb-4">
                  {siteContent.visionMission.vision.label}
                </p>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#0A1628] leading-[1.2] tracking-tight">
                  {siteContent.visionMission.vision.text}
                </p>
              </div>
            </div>

            {/* Mission Column */}
            <div className="p-8 sm:p-12 lg:p-14 bg-[#0A1628] text-white flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C8F930] mb-4">
                  {siteContent.visionMission.mission.label}
                </p>
                <p className="font-display text-2xl sm:text-3xl font-bold text-white leading-[1.2] tracking-tight">
                  {siteContent.visionMission.mission.text}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
