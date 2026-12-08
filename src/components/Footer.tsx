import { siteContent } from '../content/siteContent';

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-[#07101F] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand & Tagline */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white inline-block mb-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8F930]"
            >
              {siteContent.brand.name}
            </a>
            <p className="text-sm font-medium tracking-[0.12em] uppercase text-[#C8F930]">
              {siteContent.brand.tagline}
            </p>
          </div>

          {/* Section Links */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-400 mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {siteContent.navigation.links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-200 hover:text-[#C8F930] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F930]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Placeholders */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-400 mb-4">
              Channels
            </p>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {siteContent.footer.socials.map((social) => (
                <li key={social.platform} className="flex items-center gap-2">
                  {social.placeholder.startsWith('https://') ? (
                    <a
                      href={social.placeholder}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-white hover:text-[#C8F930] underline-offset-4 hover:underline transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F930]"
                    >
                      {social.platform}
                    </a>
                  ) : (
                    <>
                      <span className="font-medium text-white">{social.platform}</span>
                      <span aria-hidden="true" className="text-slate-500">
                        ·
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {social.placeholder}
                      </span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {siteContent.brand.copyrightYear} {siteContent.brand.name}. All rights
            reserved.
          </p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="text-slate-300 hover:text-[#C8F930] underline-offset-4 hover:underline transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F930]"
            >
              {siteContent.footer.legalLinks.privacy}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="text-slate-300 hover:text-[#C8F930] underline-offset-4 hover:underline transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F930]"
            >
              {siteContent.footer.legalLinks.terms}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
