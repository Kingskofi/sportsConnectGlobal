import {
  Shield,
  Landmark,
  Megaphone,
  Award,
  GraduationCap,
  TrendingUp,
} from 'lucide-react';
import { siteContent, type StakeholderItem } from '../content/siteContent';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

const iconMap: Record<StakeholderItem['iconName'], typeof Shield> = {
  shield: Shield,
  landmark: Landmark,
  megaphone: Megaphone,
  award: Award,
  graduation: GraduationCap,
  trending: TrendingUp,
};

export function WhoWeServe() {
  return (
    <section
      id="who-we-serve"
      aria-labelledby="who-we-serve-heading"
      className="bg-[#0A1628] text-white border-b border-white/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <Reveal className="mb-12 sm:mb-16">
          <div id="who-we-serve-heading">
            <SectionHeader
              kicker={siteContent.whoWeServe.kicker}
              heading={siteContent.whoWeServe.heading}
              theme="dark"
            />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/15">
            {siteContent.whoWeServe.items.map((item) => {
              const Icon = iconMap[item.iconName];
              return (
                <div
                  key={item.id}
                  className="p-8 sm:p-10 border-r border-b border-white/15 bg-[#0A1628] hover:bg-[#10213A] transition-colors duration-150 flex flex-col justify-between gap-8"
                >
                  <div className="w-11 h-11 border border-[#C8F930]/50 flex items-center justify-center text-[#C8F930]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-lg sm:text-xl font-medium text-white leading-snug">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
