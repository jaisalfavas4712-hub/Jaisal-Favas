import {ArrowDownRight, ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {MonogramLogo} from './MonogramLogo';

export function HeroSection() {
  return (
    <section
      id="home"
      className="bg-[#173D32] text-[#F2EBDD] pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 border-b border-[#D6C8A9]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{opacity: 0, y: 12}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end"
        >
          <div className="lg:col-span-8">
            <div className="flex items-center gap-4 mb-8">
              <MonogramLogo className="w-12 h-12 shrink-0" variant="light" />
              <div className="border-l border-[#D6C8A9]/30 pl-4">
                <p className="font-serif text-lg sm:text-xl tracking-[0.14em] text-[#F2EBDD] font-medium">
                  JAISAL FAVAS
                </p>
                <p className="text-xs sm:text-[13px] tracking-[0.12em] text-[#D6C8A9] mt-0.5">
                  DIGITAL MARKETING EXPERT &amp; PERSONAL BRANDING SPECIALIST
                </p>
              </div>
            </div>

            <h1 className="font-serif text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.08] tracking-tight text-[#F2EBDD] text-balance max-w-4xl">
              Let&apos;s Build Your Brand&apos;s{' '}
              <span className="italic font-normal text-[#D6C8A9]">Digital Future.</span>
            </h1>

            <p className="mt-7 text-base sm:text-lg leading-relaxed text-[#F2EBDD]/85 max-w-2xl">
              I help entrepreneurs and businesses grow powerful digital identities through strategic
              social media marketing, purposeful content creation, personal branding and web design.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#F2EBDD] text-[#173D32] rounded-sm hover:bg-[#D6C8A9] transition-colors duration-150 whitespace-nowrap"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#F2EBDD] border border-[#D6C8A9]/45 rounded-sm hover:bg-[#245747] hover:border-[#D6C8A9] transition-colors duration-150 whitespace-nowrap"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowDownRight className="w-4 h-4 text-[#D6C8A9]" />
              </a>
            </div>
          </div>

          <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#D6C8A9]/20 pt-8 lg:pt-2 lg:pl-8 space-y-6">
            <div>
              <p className="text-xs tracking-[0.14em] uppercase text-[#D6C8A9]">Brand Positioning</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F2EBDD]/85">
                Helping businesses and personal brands establish a strong online presence through
                social media marketing, content creation, personal branding and web solutions.
              </p>
            </div>

            <div className="pt-5 border-t border-[#D6C8A9]/15">
              <p className="text-xs tracking-[0.14em] uppercase text-[#D6C8A9]">Who I Partner With</p>
              <p className="mt-2 text-sm text-[#F2EBDD]/90 leading-relaxed">
                Business Owners · Entrepreneurs · Startups · Personal Brands · Influencers
              </p>
            </div>

            <div className="pt-5 border-t border-[#D6C8A9]/15 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs tracking-[0.12em] uppercase text-[#D6C8A9]">Experience</p>
                <p className="mt-1 font-serif text-lg text-[#F2EBDD]">1–2 Years</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.12em] uppercase text-[#D6C8A9]">Certification</p>
                <p className="mt-1 text-sm text-[#F2EBDD]">Haris &amp; Co Academy</p>
              </div>
            </div>
          </aside>
        </motion.div>
      </div>
    </section>
  );
}
