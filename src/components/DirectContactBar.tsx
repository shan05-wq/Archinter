import { Clock, Mail, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data/archinterData';
import {
  FacebookLogo,
  InstagramLogo,
  TikTokLogo,
  WhatsAppLogo,
  YouTubeLogo,
} from './SocialIcons';

export function DirectContactBar() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-6">
      <div className="bg-[#141311] text-[#E6DFD5] rounded-lg border border-[#2B2722] overflow-hidden shadow-[0_10px_28px_rgba(31,29,26,0.08)]">
        {/* Dual Call & WhatsApp Action Strip */}
        <div className="p-4 sm:p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <a
              href={STUDIO_INFO.primaryPhoneHref}
              className="inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-md bg-[#DEC07E] hover:bg-[#D1B068] text-[#181512] font-semibold text-sm tracking-wide transition-colors duration-150 tabular-nums whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DEC07E]"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>CALL: {STUDIO_INFO.primaryPhoneDisplay}</span>
            </a>

            <a
              href={STUDIO_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-md bg-[#168344] hover:bg-[#126F39] text-white font-semibold text-sm tracking-wide transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]"
            >
              <WhatsAppLogo className="w-4 h-4 shrink-0" />
              <span>WHATSAPP US</span>
            </a>
          </div>
        </div>

        {/* Studio Contact Info & Social Platforms Strip */}
        <div className="border-t border-[#292520] px-4 sm:px-5 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[#CFC8BE]">
            <a
              href={STUDIO_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-2 hover:text-white transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#DEC07E] shrink-0" aria-hidden="true" />
              <span>{STUDIO_INFO.primaryPhoneDisplay}</span>
            </a>

            <a
              href={STUDIO_INFO.secondaryPhoneHref}
              className="inline-flex items-center gap-2 hover:text-white transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#DEC07E] shrink-0" aria-hidden="true" />
              <span>{STUDIO_INFO.secondaryPhoneDisplay}</span>
            </a>

            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#DEC07E] shrink-0" aria-hidden="true" />
              <span>{STUDIO_INFO.email}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[#CFC8BE]">
            <div className="inline-flex items-center gap-2 lg:border-l lg:border-[#2E2A24] lg:pl-4 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-[#DEC07E] shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{STUDIO_INFO.hours}</span>
            </div>

            <div
              className="flex items-center gap-3"
              aria-label="Archinter social media links"
            >
              <a
                href={STUDIO_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Archinter on Instagram"
                title="Instagram"
                className="p-1.5 rounded-md text-[#CFC8BE] hover:text-white hover:bg-[#24211D] transition-colors"
              >
                <InstagramLogo className="w-4 h-4" />
              </a>

              <a
                href={STUDIO_INFO.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Archinter on TikTok"
                title="TikTok"
                className="p-1.5 rounded-md text-[#CFC8BE] hover:text-white hover:bg-[#24211D] transition-colors"
              >
                <TikTokLogo className="w-4 h-4" />
              </a>

              <a
                href={STUDIO_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Archinter on Facebook"
                title="Facebook"
                className="p-1.5 rounded-md text-[#CFC8BE] hover:text-white hover:bg-[#24211D] transition-colors"
              >
                <FacebookLogo className="w-4 h-4" />
              </a>

              <a
                href={STUDIO_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Archinter on YouTube"
                title="YouTube (@Archinter)"
                className="p-1.5 rounded-md text-[#CFC8BE] hover:text-white hover:bg-[#24211D] transition-colors"
              >
                <YouTubeLogo className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
