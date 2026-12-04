import {ArrowUpRight} from 'lucide-react';
import {SERVICES} from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  const featuredServices = SERVICES.filter((service) => service.featured);
  const additionalServices = SERVICES.filter((service) => !service.featured);

  return (
    <section
      id="services"
      className="bg-[#F7F2E8] text-[#292D29] py-20 sm:py-28 border-b border-[#173D32]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#173D32]/15">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#245747]">
              02 · Services
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#173D32] text-balance">
              Focused Digital Capabilities for Modern Brands
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#292D29]/80 max-w-lg leading-relaxed">
            Every engagement aligns creative storytelling with practical digital execution—anchored
            by social media marketing, content creation, and personal brand positioning.
          </p>
        </div>

        {/* Flagship 3 Core Specialties */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featuredServices.map((service) => (
            <article
              key={service.number}
              className="group bg-[#173D32] text-[#F2EBDD] p-8 sm:p-9 rounded-sm flex flex-col justify-between border border-[#173D32] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between text-xs tracking-[0.14em] uppercase text-[#D6C8A9]">
                  <span>{service.number}</span>
                  <span>Core Specialty</span>
                </div>

                <h3 className="mt-6 font-serif text-2xl leading-snug text-[#F2EBDD]">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#F2EBDD]/82">
                  {service.description}
                </p>

                <ul className="mt-6 pt-5 border-t border-[#D6C8A9]/20 space-y-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="text-xs text-[#D6C8A9] tracking-wide">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <a
                  href="#contact"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F2EBDD] border-b border-[#D6C8A9]/50 pb-1 hover:text-[#D6C8A9] hover:border-[#D6C8A9] transition-colors"
                >
                  <span>Inquire About This Service</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Supporting Growth & Creative Services (04-10) */}
        <div className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-xl sm:text-2xl text-[#173D32]">
              Growth, Performance &amp; Creative Services
            </h3>
            <span className="text-xs tracking-[0.12em] uppercase text-[#245747]">
              04 — 10
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#173D32]/12 border border-[#173D32]/12 rounded-sm overflow-hidden">
            {additionalServices.map((service) => (
              <article
                key={service.number}
                className="bg-[#F2EBDD] p-7 flex flex-col justify-between hover:bg-[#EFE6D5] transition-colors duration-150"
              >
                <div>
                  <span className="text-xs font-medium tracking-[0.14em] text-[#245747]">
                    {service.number}
                  </span>
                  <h4 className="mt-3 font-serif text-xl text-[#173D32] leading-snug">
                    {service.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#292D29]/80">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#173D32]/10 flex items-center justify-between gap-4">
                  <span className="text-xs text-[#292D29]/65 truncate">
                    {service.deliverables.join(' · ')}
                  </span>
                  <a
                    href="#contact"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#173D32] hover:text-[#245747] whitespace-nowrap shrink-0"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}

            {/* 8th cell filler so 7 items in 3-col grid form a balanced architectural block on desktop */}
            <div className="hidden lg:flex bg-[#EFE6D5]/70 p-7 flex-col justify-between">
              <div>
                <p className="text-xs tracking-[0.14em] uppercase text-[#245747]">
                  Tailored Scope
                </p>
                <p className="mt-3 font-serif text-xl text-[#173D32] leading-snug">
                  Need a combined web, Shopify &amp; marketing roadmap?
                </p>
              </div>
              <a
                href="#contact"
                onClick={() => onSelectService('General Brand Consultation')}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#173D32] hover:text-[#245747]"
              >
                <span>Discuss Custom Scope</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
