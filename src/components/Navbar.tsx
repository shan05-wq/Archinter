import { useState } from 'react';
import { Clock, Mail, Menu, Phone, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/archinterData';
import {
  FacebookLogo,
  InstagramLogo,
  TikTokLogo,
  WhatsAppLogo,
  YouTubeLogo,
} from './SocialIcons';

interface NavbarProps {
  onOpenQuote: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'Personal Feed', href: '#personal-feed' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E6DFD5]">
      {/* Top Studio Info & Social Links Bar (Desktop/Tablet) */}
      <div className="hidden md:block bg-[#141311] text-[#CFC8BE] border-b border-[#292520]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-9 flex items-center justify-between gap-6 text-xs">
          <div className="flex items-center gap-5 min-w-0">
            <a
              href={STUDIO_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-[#DEC07E]" aria-hidden="true" />
              <span>{STUDIO_INFO.primaryPhoneDisplay}</span>
            </a>

            <a
              href={STUDIO_INFO.secondaryPhoneHref}
              className="hidden lg:inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-[#DEC07E]" aria-hidden="true" />
              <span>{STUDIO_INFO.secondaryPhoneDisplay}</span>
            </a>

            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5 text-[#DEC07E]" aria-hidden="true" />
              <span>{STUDIO_INFO.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden lg:inline-flex items-center gap-1.5 pr-4 border-r border-[#2E2A24] whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-[#DEC07E]" aria-hidden="true" />
              <span className="tabular-nums">{STUDIO_INFO.hours}</span>
            </div>

            <div
              className="flex items-center gap-2.5"
              aria-label="Archinter direct messaging and social links"
            >
              <a
                href={STUDIO_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Archinter on WhatsApp"
                title="WhatsApp"
                className="p-1 text-[#25D366] hover:text-white transition-colors"
              >
                <WhatsAppLogo className="w-3.5 h-3.5" />
              </a>

              <a
                href={STUDIO_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Archinter on Instagram"
                title="Instagram"
                className="p-1 text-[#CFC8BE] hover:text-white transition-colors"
              >
                <InstagramLogo className="w-3.5 h-3.5" />
              </a>

              <a
                href={STUDIO_INFO.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Archinter on TikTok"
                title="TikTok"
                className="p-1 text-[#CFC8BE] hover:text-white transition-colors"
              >
                <TikTokLogo className="w-3.5 h-3.5" />
              </a>

              <a
                href={STUDIO_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Archinter on Facebook"
                title="Facebook"
                className="p-1 text-[#CFC8BE] hover:text-white transition-colors"
              >
                <FacebookLogo className="w-3.5 h-3.5" />
              </a>

              <a
                href={STUDIO_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Archinter on YouTube"
                title="YouTube (@Archinter)"
                className="p-1 text-[#CFC8BE] hover:text-white transition-colors"
              >
                <YouTubeLogo className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main 3-Zone Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-2xl font-medium tracking-tight text-[#1F1D1A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#785E3D] rounded-sm"
        >
          Archinter
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#524C44]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#1F1D1A] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#1F1D1A] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-150 after:origin-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#785E3D] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-medium text-white bg-[#785E3D] hover:bg-[#634D31] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#785E3D]"
          >
            Get Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#1F1D1A] rounded-md hover:bg-[#EFEAE2] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E6DFD5] bg-[#FAF8F5] px-4 py-4 space-y-3">
          <nav aria-label="Mobile" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-[#3D3832] hover:bg-[#EFEAE2] rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#E6DFD5] grid grid-cols-2 gap-2">
            <a
              href={STUDIO_INFO.primaryPhoneHref}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-semibold text-[#181512] bg-[#DEC07E] rounded-md tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{STUDIO_INFO.primaryPhoneDisplay}</span>
            </a>
            <a
              href={STUDIO_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-semibold text-white bg-[#168344] rounded-md"
            >
              <WhatsAppLogo className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenQuote();
            }}
            className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#785E3D] hover:bg-[#634D31] rounded-md transition-colors cursor-pointer"
          >
            Get Quote
          </button>

          <div className="pt-2 border-t border-[#E6DFD5] flex items-center justify-between text-xs text-[#5E574E]">
            <a href={`mailto:${STUDIO_INFO.email}`} className="truncate">
              {STUDIO_INFO.email}
            </a>
            <div className="flex items-center gap-3">
              <a
                href={STUDIO_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Archinter on Instagram"
              >
                <InstagramLogo className="w-4 h-4" />
              </a>
              <a
                href={STUDIO_INFO.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Archinter on TikTok"
              >
                <TikTokLogo className="w-4 h-4" />
              </a>
              <a
                href={STUDIO_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Archinter on Facebook"
              >
                <FacebookLogo className="w-4 h-4" />
              </a>
              <a
                href={STUDIO_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Archinter on YouTube"
              >
                <YouTubeLogo className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
