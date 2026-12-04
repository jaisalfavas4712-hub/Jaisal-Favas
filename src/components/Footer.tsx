import {Instagram, Linkedin, Mail, MessageCircle} from 'lucide-react';
import {CONTACT_INFO} from '../data/portfolioData';
import {MonogramLogo} from './MonogramLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#173D32] text-[#F2EBDD] border-t border-[#D6C8A9]/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 pb-10 border-b border-[#D6C8A9]/15">
          <div className="flex items-start gap-4">
            <MonogramLogo className="w-11 h-11 shrink-0" variant="light" />
            <div>
              <p className="font-serif text-lg sm:text-xl tracking-wide text-[#F2EBDD]">
                JF – JAISAL FAVAS
              </p>
              <p className="mt-1 text-sm text-[#D6C8A9]">
                Digital Marketing Expert &amp; Personal Branding Specialist.
              </p>
              <p className="mt-2 font-serif italic text-sm text-[#F2EBDD]/85">
                &ldquo;Building Digital Brands. Creating Lasting Impact.&rdquo;
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CONTACT_INFO.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Jaisal Favas on Instagram"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#F2EBDD] border border-[#D6C8A9]/25 rounded-sm hover:bg-[#245747] hover:border-[#D6C8A9] transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#D6C8A9]" />
              <span>Instagram</span>
            </a>
            <a
              href={CONTACT_INFO.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Jaisal Favas on LinkedIn"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#F2EBDD] border border-[#D6C8A9]/25 rounded-sm hover:bg-[#245747] hover:border-[#D6C8A9] transition-colors"
            >
              <Linkedin className="w-4 h-4 text-[#D6C8A9]" />
              <span>LinkedIn</span>
            </a>
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Jaisal Favas on WhatsApp"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#F2EBDD] border border-[#D6C8A9]/25 rounded-sm hover:bg-[#245747] hover:border-[#D6C8A9] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#D6C8A9]" />
              <span>WhatsApp</span>
            </a>
            <a
              href={CONTACT_INFO.emailHref}
              aria-label="Email Jaisal Favas"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#F2EBDD] border border-[#D6C8A9]/25 rounded-sm hover:bg-[#245747] hover:border-[#D6C8A9] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#D6C8A9]" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F2EBDD]/65">
          <p>&copy; {currentYear} Jaisal Favas. All rights reserved.</p>
          <p>Social Media Marketing · Content Creation · Personal Branding · Web &amp; Shopify</p>
        </div>
      </div>
    </footer>
  );
}
