import React from 'react';
import { motion } from 'framer-motion';
import type { SiteContent } from '../data/content';

interface StorySectionProps {
  content: SiteContent['story'];
}

export const StorySection: React.FC<StorySectionProps> = ({ content }) => {
  return (
    <section
      id="story"
      className="relative scroll-mt-[72px] overflow-hidden bg-[#F3ECE1] text-[#171513] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Architectural Interior Image Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[4px] bg-[#E4D9C5] shadow-[0_32px_70px_-28px_rgba(23,21,19,0.28)]">
              <img
                src="./images/interior-atmosphere.jpg"
                alt="Q Stand architectural interior with travertine, fluted oak slats and pendant ring lights"
                className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-[1.03]"
              />
            </div>

            {/* Editorial Floating Plaque */}
            <div className="mt-5 inline-flex items-center gap-4 border border-[#171513]/14 bg-[#FBF7F0] px-5 py-3.5 shadow-[0_14px_34px_-18px_rgba(23,21,19,0.25)] sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0">
              <span className="h-2 w-2 rounded-full bg-[#C84B31]" />
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#5B534A]">
                  {content.floatingLabel}
                </p>
                <p className="font-editorial text-xl font-medium text-[#171513]">
                  {content.floatingValue}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="mb-4 text-[11px] font-semibold tracking-[0.28em] uppercase text-[#C84B31]">
              {content.eyebrow}
            </p>
            <h2 className="font-editorial text-[clamp(2.4rem,4.4vw,3.9rem)] font-light leading-[1.04] tracking-[-0.015em] text-[#171513]">
              {content.title}
            </h2>
            <p className="mt-6 text-[17px] font-medium leading-[1.6] text-[#171513]/90">
              {content.lead}
            </p>
            <p className="mt-4 text-[15px] leading-[1.78] text-[#5B534A]">
              {content.body}
            </p>

            {/* 3 Architectural Pillars */}
            <div className="mt-10 divide-y divide-[#171513]/12 border-t border-b border-[#171513]/12">
              {content.pillars.map((pillar) => (
                <div key={pillar.num} className="grid grid-cols-12 gap-4 py-5">
                  <span className="col-span-2 font-editorial text-xl italic text-[#C84B31]">
                    {pillar.num}
                  </span>
                  <div className="col-span-10">
                    <h3 className="text-[14.5px] font-semibold tracking-[0.02em] text-[#171513]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#5B534A]">
                      {pillar.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
