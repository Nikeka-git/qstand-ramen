import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { InstagramIcon } from './Icons';
import { BRAND_LINKS, type SiteContent } from '../data/content';

interface FooterProps {
  nav: SiteContent['nav'];
  footer: SiteContent['footer'];
}

export const Footer: React.FC<FooterProps> = ({ nav, footer }) => {
  return (
    <footer className="relative overflow-hidden border-t border-[#F5F0E8]/10 bg-[#0A0908] pt-16 pb-10">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo />
            <p className="mt-5 max-w-[340px] text-[13.5px] leading-[1.7] text-[#A89F94]">
              {footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="mb-4 text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#C6A477]">
              {footer.navTitle}
            </p>
            <ul className="space-y-2.5 text-[13.5px] text-[#A89F94]">
              <li>
                <a href="#story" className="hover:text-[#F5F0E8] transition-colors">
                  {nav.story}
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#F5F0E8] transition-colors">
                  {nav.menu}
                </a>
              </li>
              <li>
                <a href="#cafe" className="hover:text-[#F5F0E8] transition-colors">
                  {nav.cafe}
                </a>
              </li>
              <li>
                <a href="#visit" className="hover:text-[#F5F0E8] transition-colors">
                  {nav.visit}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="mb-4 text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#C6A477]">
              {footer.socialTitle}
            </p>
            <div className="flex flex-col gap-2.5 text-[13.5px] text-[#A89F94]">
              <a
                href={BRAND_LINKS.instagramRamen}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#F5F0E8] transition-colors"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#C84B31]" />
                <span>@qstandramen</span>
              </a>
              <a
                href={BRAND_LINKS.instagramCoffee}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#F5F0E8] transition-colors"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#C6A477]" />
                <span>@qstandcoffee</span>
              </a>
              <a
                href={BRAND_LINKS.qrMenu}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#F5F0E8] transition-colors"
              >
                <span>AKINSOFT QR Menu</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Giant Architectural Watermark */}
        <div className="pointer-events-none my-10 select-none overflow-hidden text-center">
          <span className="font-editorial text-[clamp(3.8rem,15vw,13rem)] font-light leading-none tracking-[0.12em] text-[#F5F0E8]/[0.045]">
            Q STAND
          </span>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#F5F0E8]/10 pt-6 text-[11.5px] text-[#A89F94]/75 sm:flex-row sm:items-center">
          <p>{footer.rights}</p>
          <p>{footer.vatShort}</p>
        </div>
      </div>
    </footer>
  );
};
