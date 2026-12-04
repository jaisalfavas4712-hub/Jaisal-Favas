import {User} from 'lucide-react';
import {useState} from 'react';

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className="bg-[#F2EBDD] text-[#292D29] py-20 sm:py-28 border-b border-[#173D32]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#245747]">
              01 · About Me
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.15] text-[#173D32] text-balance">
              More Than Marketing. Building Digital Identity.
            </h2>

            <figure className="mt-8 max-w-md lg:max-w-none">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-sm border border-[#173D32]/15 bg-[#F7F2E8]">
                {imageError ? (
                  <div className="w-full h-full bg-gradient-to-br from-[#173D32] to-[#245747] text-[#F2EBDD] flex flex-col items-center justify-center p-8 text-center">
                    <User className="w-10 h-10 text-[#D6C8A9] mb-3" />
                    <p className="font-serif text-xl">Jaisal Favas</p>
                    <p className="mt-1 text-xs text-[#D6C8A9]">
                      Digital Marketing &amp; Personal Branding
                    </p>
                  </div>
                ) : (
                  <img
                    src="/assets/aistudio/WhatsApp_Image_2026-11-27_at_1.35.00_AM_83c25fef.jpeg"
                    alt="Portrait of Jaisal Favas, Digital Marketing Expert and Personal Branding Specialist"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                )}
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs text-[#292D29]/70">
                <span>Jaisal Favas</span>
                <span>Digital Marketing &amp; Personal Branding</span>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 lg:pt-10 space-y-6 text-base sm:text-[17px] leading-[1.75] text-[#292D29]/90">
            <p className="font-serif text-xl sm:text-2xl leading-snug text-[#173D32] pb-2">
              Social media strategy, creative content production, and digital identity combined into
              clear brand experiences designed for measurable online growth.
            </p>
            <p>
              I&apos;m Jaisal Favas, a creative digital marketer passionate about building strong
              personal brands, crafting impactful social content and helping businesses grow online.
            </p>
            <p>
              With 1–2 years of experience in digital marketing, I combine creative thinking,
              content creation, web development and marketing strategy to create meaningful digital
              experiences.
            </p>
            <p>
              My core focus is helping entrepreneurs, startups and business owners build an engaging
              digital presence through social media marketing and content creation—supported by
              personal branding, SEO, website design and Shopify.
            </p>

            <div className="pt-8 mt-8 border-t border-[#173D32]/15 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs tracking-[0.12em] uppercase text-[#245747]">Practice</p>
                <p className="mt-1.5 font-serif text-xl text-[#173D32]">1–2 Years</p>
                <p className="mt-1 text-xs text-[#292D29]/70">Digital Marketing &amp; Content</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.12em] uppercase text-[#245747]">Core Focus</p>
                <p className="mt-1.5 font-serif text-xl text-[#173D32]">Social &amp; Content</p>
                <p className="mt-1 text-xs text-[#292D29]/70">
                  Social Media Marketing &amp; Content Creation
                </p>
              </div>
              <div>
                <p className="text-xs tracking-[0.12em] uppercase text-[#245747]">Credential</p>
                <p className="mt-1.5 font-serif text-xl text-[#173D32]">Certified</p>
                <p className="mt-1 text-xs text-[#292D29]/70">Haris &amp; Co Academy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
