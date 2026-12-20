import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Coffee } from 'lucide-react';
import { InstagramIcon } from './Icons';
import { BRAND_LINKS, type SiteContent } from '../data/content';

interface CoffeeSectionProps {
  content: SiteContent['cafe'];
}

export const CoffeeSection: React.FC<CoffeeSectionProps> = ({ content }) => {
  return (
    <section
      id="cafe"
      className="relative scroll-mt-[72px] overflow-hidden bg-[#F3ECE1] text-[#171513] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1 lg:col-span-6"
          >
            <p className="mb-4 text-[11px] font-semibold tracking-[0.28em] uppercase text-[#C84B31]">
              {content.eyebrow}
            </p>
            <h2 className="font-editorial text-[clamp(2.5rem,4.5vw,4rem)] font-light leading-[1.03] text-[#171513]">
              {content.title}
            </h2>
            <p className="mt-5 text-[17.5px] font-medium leading-[1.55] text-[#171513]/90">
              {content.subtitle}
            </p>
            <p className="mt-4 text-[15px] leading-[1.78] text-[#5B534A]">
              {content.body}
            </p>

            {/* Stats Row */}
            <div className="mt-9 grid grid-cols-3 gap-4 border-y border-[#171513]/14 py-6">
              {content.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-editorial text-3xl sm:text-[34px] font-medium leading-none text-[#171513]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[11px] leading-[1.4] text-[#5B534A]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Highlight Chips (real @qstandcoffee story highlights) */}
            <div className="mt-7">
              <p className="mb-3 text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#5B534A]">
                {content.highlightsTitle}
              </p>
              <div className="flex flex-wrap gap-2">
                {content.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#171513]/16 bg-[#FBF7F0] px-3.5 py-1.5 text-[11.5px] font-medium text-[#171513]/85"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={BRAND_LINKS.instagramCoffee}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#171513] px-6 py-3.5 text-[11.5px] font-semibold tracking-[0.16em] uppercase text-[#F5F0E8] transition-all hover:bg-[#C84B31]"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{content.ctaInstagram}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Photography Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-1 lg:order-2 lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[4px] bg-[#E4D9C5] shadow-[0_32px_70px_-28px_rgba(23,21,19,0.28)]">
              <img
                src="./images/coffee-bar.jpg"
                alt="Q Stand specialty latte in terracotta cup with burnt Basque cheesecake on travertine counter"
                className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-[1.03]"
              />
            </div>

            <div className="mt-5 inline-flex items-center gap-3.5 border border-[#171513]/14 bg-[#FBF7F0] px-5 py-3.5 shadow-[0_14px_34px_-18px_rgba(23,21,19,0.22)] sm:absolute sm:-bottom-6 sm:left-6 sm:mt-0">
              <Coffee className="h-4 w-4 text-[#C84B31]" />
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#5B534A]">
                  {content.hoursLabel}
                </p>
                <p className="font-editorial text-xl font-medium text-[#171513]">
                  {content.hoursValue}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
