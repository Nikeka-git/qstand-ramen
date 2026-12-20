import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Clock, Coffee, MapPin } from 'lucide-react';
import type { SiteContent } from '../data/content';

interface HeroProps {
  content: SiteContent['hero'];
  onOpenReserve: () => void;
}

function isTurkeyKitchenOpen(): boolean {
  try {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Istanbul',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const parts = formatter.format(new Date()).split(':');
    const minutes = Number(parts[0]) * 60 + Number(parts[1]);
    return minutes >= 12 * 60 && minutes < 22 * 60 + 30;
  } catch {
    return true;
  }
}

export const Hero: React.FC<HeroProps> = ({ content, onOpenReserve }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [kitchenOpen, setKitchenOpen] = useState<boolean>(() => isTurkeyKitchenOpen());

  useEffect(() => {
    const id = window.setInterval(() => setKitchenOpen(isTurkeyKitchenOpen()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0D0C0B]"
    >
      {/* Background photograph with scroll parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="./images/hero-ramen.jpg"
          alt="Q Stand signature beef ramen bowl in candlelit Japandi interior"
          className="h-full w-full object-cover object-[72%_48%] sm:object-[64%_50%]"
        />
      </motion.div>

      {/* Architectural warm obsidian gradient scrims */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0D0C0B]/95 via-[#0D0C0B]/68 to-[#0D0C0B]/18" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0C0B] via-[#0D0C0B]/15 to-[#0D0C0B]/55" />

      {/* Spacer for fixed navbar */}
      <div className="h-24 shrink-0" />

      {/* Primary Hero Copy */}
      <motion.div
        style={{ opacity: copyOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12"
      >
        <div className="max-w-[680px]">
          {/* Live Turkey Kitchen Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#F5F0E8]/18 bg-[#161412]/72 px-4 py-2 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span
                className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                  kitchenOpen ? 'bg-emerald-400' : 'bg-[#C6A477]'
                }`}
              />
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  kitchenOpen ? 'bg-emerald-400' : 'bg-[#C6A477]'
                }`}
              />
            </span>
            <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#F5F0E8]/90">
              {kitchenOpen ? content.statusOpen : content.statusClosed}
            </span>
          </motion.div>

          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mb-4 text-[11.5px] font-semibold tracking-[0.26em] uppercase text-[#C6A477]"
          >
            {content.eyebrow}
          </motion.p>

          {/* Monumental Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-[clamp(3rem,6.8vw,6.2rem)] font-light leading-[0.98] tracking-[-0.02em] text-[#F5F0E8]"
          >
            <span className="block">{content.titleLine1}</span>
            <span className="block italic font-normal text-[#F3ECE1]/95">
              {content.titleLine2}
            </span>
          </motion.h1>

          {/* Editorial Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24 }}
            className="mt-7 max-w-[540px] text-[15px] sm:text-[16px] leading-[1.7] text-[#F5F0E8]/78"
          >
            {content.subtitle}
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.34 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#menu"
              className="group inline-flex items-center gap-3 rounded-full bg-[#C84B31] px-7 py-3.5 text-[12px] font-semibold tracking-[0.16em] uppercase text-[#F5F0E8] transition-all hover:bg-[#DF5A3E] active:scale-[0.98]"
            >
              <span>{content.ctaMenu}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={onOpenReserve}
              className="inline-flex items-center gap-2 rounded-full border border-[#F5F0E8]/28 bg-[#0D0C0B]/35 px-7 py-3.5 text-[12px] font-semibold tracking-[0.16em] uppercase text-[#F5F0E8] backdrop-blur-md transition-all hover:border-[#C6A477] hover:text-[#C6A477] cursor-pointer"
            >
              {content.ctaReserve}
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Metadata Bar */}
      <div className="relative z-10 border-t border-[#F5F0E8]/12 bg-[#0D0C0B]/55 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[11.5px] tracking-[0.12em] uppercase text-[#F5F0E8]/75">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-[#C6A477]" />
              {content.metaKitchen}
            </span>
            <span className="inline-flex items-center gap-2">
              <Coffee className="h-3.5 w-3.5 text-[#C6A477]" />
              {content.metaCafe}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#C6A477]" />
              {content.metaLocation}
            </span>
          </div>

          <a
            href="#story"
            className="hidden sm:inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#A89F94] transition-colors hover:text-[#F5F0E8]"
          >
            <span>{content.scrollHint}</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};
