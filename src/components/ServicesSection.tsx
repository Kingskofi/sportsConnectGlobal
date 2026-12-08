import { ArrowUpRight } from 'lucide-react';
import { siteContent } from '../content/siteContent';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <Reveal className="mb-12 sm:mb-16">
          <div id="services-heading">
            <SectionHeader
              kicker={siteContent.services.kicker}
              heading={siteContent.services.heading}
              theme="light"
            />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200">
            {siteContent.services.items.map((service) => (
              <article
                key={service.number}
                className="group p-6 sm:p-8 border-r border-b border-slate-200 bg-white hover:bg-[#F8FAFC] transition-colors duration-150 flex flex-col justify-between min-h-[260px]"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-slate-600 mb-5">
                    <span className="font-semibold text-[#0A1628]">{service.number}</span>
                    {service.statusLabel && (
                      <span className="font-sans font-semibold text-[#0A1628] bg-[#C8F930] px-2 py-0.5">
                        {service.statusLabel}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#0A1628] tracking-tight leading-snug mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0A1628] hover:text-slate-600 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A1628]"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
