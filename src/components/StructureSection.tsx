import { siteContent } from '../content/siteContent';
import IvanImage from '../assets/images/ivan.png';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

export function StructureSection() {
  const [executiveRole, ...teamRoles] = siteContent.structure.roles;

  return (
    <section
      id="team"
      aria-labelledby="structure-heading"
      className="bg-[#F8FAFC] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <Reveal className="mb-12 sm:mb-16">
          <div id="structure-heading">
            <SectionHeader
              kicker={siteContent.structure.kicker}
              heading={siteContent.structure.heading}
              theme="light"
              align="center"
            />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {executiveRole && (
              <article className="overflow-hidden border border-slate-200 bg-[#0A1628]">
                <img
                  src={IvanImage}
                  alt="Ivan, Founder and Managing Director"
                  className="h-72 w-full object-cover object-[center_25%] sm:h-80"
                />
                <div className="relative p-8 sm:p-10">
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1.5 bg-[#C8F930]"
                  />
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#C8F930]">
                    Ivan Tomefa Adiku
                  </p>
                  <h3 className="max-w-md font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-white">
                    {executiveRole.title}
                  </h3>
                  {executiveRole.scope && (
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-200">
                      {executiveRole.scope}
                    </p>
                  )}
                </div>
              </article>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {teamRoles.map((role) => (
                <article
                  key={role.title}
                  className="flex min-h-36 flex-col justify-between border border-slate-200 bg-white p-6 sm:p-7 transition-colors duration-150 hover:border-[#0A1628]/30"
                >
                  <span
                    aria-hidden="true"
                    className="mb-6 block h-1 w-10 bg-[#C8F930]"
                  />
                  <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug tracking-tight text-[#0A1628]">
                    {role.title}
                  </h3>
                  {role.scope && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {role.scope}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
