import {ArrowRight, MessageSquareQuote} from 'lucide-react';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="bg-[#F7F2E8] text-[#292D29] py-20 sm:py-24 border-b border-[#173D32]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#245747]">
              07 · Testimonials
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#173D32] text-balance">
              Client Words &amp; Reflections
            </h2>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#F2EBDD] border border-[#173D32]/15 p-8 sm:p-10 rounded-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-[#173D32]/10 text-[#173D32] flex items-center justify-center shrink-0">
                  <MessageSquareQuote className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs tracking-[0.14em] uppercase text-[#245747] font-medium">
                    Coming Soon
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl sm:text-2xl text-[#173D32]">
                    Verified Client Feedback Being Curated
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#292D29]/80">
                    Authentic client testimonials and collaboration reflections will be published
                    here directly from real projects. No placeholder quotes or fabricated reviews
                    are displayed.
                  </p>
                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#173D32] border-b border-[#173D32]/40 pb-0.5 hover:text-[#245747] hover:border-[#245747] transition-colors"
                  >
                    <span>Start a Project Together</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
