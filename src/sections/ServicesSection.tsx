import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { SERVICES } from '../data/content';
import { ResilientImage } from '../components/ResilientImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

/**
 * Apple.com flagship hardware-finish Services showcase for the 4 core offerings:
 * UI/UX Design, Website Development, Video Editing, and Custom Software Development.
 * Zero listed prices — every tile guides customers straight into custom pricing enquiry.
 */
export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="relative bg-[var(--bg)] py-16 sm:py-24 lg:py-28">
      <div className="site-container">
        {/* Clean Editorial Heading & Subheading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 sm:mb-14">
          <div>
            <p className="apple-eyebrow text-[var(--text-muted)] mb-2">Services &amp; Packages</p>
            <h2 className="apple-section-title text-[var(--text)]">
              Four focused crafts.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-muted)]">
            Tailored packages · Enquire directly for custom pricing.
          </p>
        </div>

        {/* 2x2 Flagship Apple Keynote Photography Bento Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onSelectService(service.title)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectService(service.title);
                }
              }}
              className="group apple-pro-tile overflow-hidden flex flex-col justify-between cursor-pointer hover:-translate-y-1 text-left"
            >
              {/* Top Flagship Typography Zone */}
              <div className="p-7 sm:p-9 pb-5 sm:pb-6 relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[#F37021] tabular-nums">
                    {service.number} · {service.eyebrow}
                  </span>
                  <span className="text-[11px] font-medium text-white/55">Custom Quote</span>
                </div>

                <h3 className="mt-3 font-display text-2xl sm:text-[32px] font-semibold tracking-[-0.03em] leading-[1.1] apple-titanium-text">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm sm:text-[15px] text-[#A1A1A6] leading-snug max-w-md">
                  {service.subline}
                </p>

                <p className="mt-4 text-xs text-[#8E8E93]">
                  {service.deliverables.join(' · ')}
                </p>

                <div className="mt-5">
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-[#2997FF] group-hover:underline underline-offset-4">
                    <span>Enquire for pricing</span>
                    <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>

              {/* Seamless Apple Studio Visual Zone */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <ResilientImage
                  src={service.image.url}
                  fallbackSrc={service.image.fallback}
                  alt={service.image.alt}
                  containerClassName="w-full h-full bg-black"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {/* Soft top feather so the studio visual melts smoothly into the obsidian card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#0b0b0e] to-transparent"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
