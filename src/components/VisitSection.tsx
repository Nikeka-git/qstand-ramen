import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Clock, Copy, MapPin, Wifi } from 'lucide-react';
import { InstagramIcon } from './Icons';
import { BRAND_LINKS, type SiteContent } from '../data/content';

interface VisitSectionProps {
  content: SiteContent['visit'];
  onOpenReserve: () => void;
}

export const VisitSection: React.FC<VisitSectionProps> = ({ content, onOpenReserve }) => {
  const [copiedWifi, setCopiedWifi] = useState(false);

  const handleCopyWifi = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_LINKS.wifiPassword);
    } catch {
      // Fallback ignored cleanly in preview
    }
    setCopiedWifi(true);
    window.setTimeout(() => setCopiedWifi(false), 2200);
  };

  return (
    <section
      id="visit"
      className="relative scroll-mt-[72px] bg-[#0D0C0B] py-24 sm:py-32 border-t border-[#F5F0E8]/10"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Hospitality Info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <p className="mb-3 text-[11px] font-semibold tracking-[0.28em] uppercase text-[#C6A477]">
              {content.eyebrow}
            </p>
            <h2 className="font-editorial text-[clamp(2.4rem,4vw,3.7rem)] font-light leading-[1.04] text-[#F5F0E8]">
              {content.title}
            </h2>

            <div className="mt-10 space-y-7 border-t border-[#F5F0E8]/12 pt-8">
              {/* Address */}
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C84B31]" />
                <div>
                  <p className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#C6A477]">
                    {content.addressLabel}
                  </p>
                  <p className="mt-1.5 text-[15px] font-medium text-[#F5F0E8]">
                    {content.addressLine1}
                  </p>
                  <p className="text-[14px] text-[#A89F94]">{content.addressLine2}</p>
                  <p className="mt-1 text-[12.5px] italic text-[#A89F94]/80">
                    {content.landmark}
                  </p>
                </div>
              </div>

              {/* Dual Hours */}
              <div className="flex items-start gap-4">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-[#C84B31]" />
                <div>
                  <p className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#C6A477]">
                    {content.hoursLabel}
                  </p>
                  <p className="mt-1.5 text-[14.5px] text-[#F5F0E8]">{content.kitchenHours}</p>
                  <p className="mt-1 text-[14px] text-[#A89F94]">{content.cafeHours}</p>
                </div>
              </div>

              {/* Interactive Guest Wi-Fi Card */}
              <div className="rounded-[4px] border border-[#C6A477]/25 bg-[#161412] p-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#C84B31]/16 text-[#C84B31]">
                      <Wifi className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C6A477]">
                        {content.wifiLabel}
                      </p>
                      <p className="mt-0.5 font-mono text-[15px] tracking-[0.06em] text-[#F5F0E8]">
                        {BRAND_LINKS.wifiPassword}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyWifi}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[10.5px] font-semibold tracking-[0.14em] uppercase transition-all cursor-pointer ${
                      copiedWifi
                        ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                        : 'border-[#F5F0E8]/20 text-[#F5F0E8] hover:border-[#C6A477] hover:text-[#C6A477]'
                    }`}
                  >
                    {copiedWifi ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedWifi ? content.wifiCopied : content.wifiCopy}</span>
                  </button>
                </div>
                <p className="mt-3 text-[12px] text-[#A89F94]">{content.wifiSub}</p>
              </div>

              {/* Social Links */}
              <div>
                <p className="mb-3 text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#C6A477]">
                  {content.socialLabel}
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={BRAND_LINKS.instagramRamen}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F5F0E8]/18 bg-[#161412] px-4 py-2 text-[12px] text-[#F5F0E8] transition-colors hover:border-[#C84B31] hover:text-[#C84B31]"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                    <span>@qstandramen</span>
                  </a>
                  <a
                    href={BRAND_LINKS.instagramCoffee}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F5F0E8]/18 bg-[#161412] px-4 py-2 text-[12px] text-[#F5F0E8] transition-colors hover:border-[#C6A477] hover:text-[#C6A477]"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                    <span>@qstandcoffee</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Architectural Map Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-col lg:col-span-7"
          >
            <div className="relative min-h-[380px] flex-1 overflow-hidden rounded-[6px] border border-[#F5F0E8]/14 bg-[#161412]">
              <iframe
                title="Q Stand Ramen & Noodles Kestel Alanya Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=32.0490%2C36.5010%2C32.0860%2C36.5240&layer=mapnik&marker=36.5126%2C32.0672"
                className="map-editorial absolute inset-0 h-full w-full border-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0C0B]/88 via-transparent to-[#0D0C0B]/30" />

              {/* Top coordinate pill */}
              <div className="absolute top-4 left-4 rounded-full border border-[#F5F0E8]/18 bg-[#0D0C0B]/78 px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.12em] text-[#C6A477] backdrop-blur-md">
                {BRAND_LINKS.coordinates}
              </div>

              {/* Bottom action overlay */}
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={BRAND_LINKS.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F5F0E8]/25 bg-[#0D0C0B]/82 px-5 py-2.5 text-[11.5px] font-semibold tracking-[0.14em] uppercase text-[#F5F0E8] backdrop-blur-md transition-colors hover:border-[#C6A477] hover:text-[#C6A477]"
                >
                  <span>{content.openMaps}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onOpenReserve}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C84B31] px-6 py-2.5 text-[11.5px] font-semibold tracking-[0.14em] uppercase text-[#F5F0E8] transition-colors hover:bg-[#DF5A3E] cursor-pointer"
                >
                  {content.reserveCta}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
