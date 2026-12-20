import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { SiteContent } from '../data/content';
import type { MenuCategory } from '../data/menu';

interface SignatureTriptychProps {
  content: SiteContent['signatures'];
  onSelectCategory: (category: MenuCategory) => void;
}

export const SignatureTriptych: React.FC<SignatureTriptychProps> = ({
  content,
  onSelectCategory,
}) => {
  return (
    <section className="relative bg-[#0D0C0B] py-24 sm:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[11px] font-semibold tracking-[0.28em] uppercase text-[#C6A477]">
              {content.eyebrow}
            </p>
            <h2 className="font-editorial text-[clamp(2.3rem,4vw,3.6rem)] font-light leading-[1.06] text-[#F5F0E8]">
              {content.title}
            </h2>
          </div>
          <p className="max-w-[360px] text-[14px] leading-[1.65] text-[#A89F94]">
            {content.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {content.items.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onSelectCategory(item.category)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col overflow-hidden rounded-[4px] border border-[#F5F0E8]/10 bg-[#161412] text-left transition-colors hover:border-[#C6A477]/45 cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161412] via-[#161412]/10 to-transparent" />
                <span className="tabular-price absolute top-4 right-4 rounded-full border border-[#F5F0E8]/18 bg-[#0D0C0B]/70 px-3 py-1 text-[11px] font-medium tracking-[0.06em] text-[#F5F0E8] backdrop-blur-md">
                  {content.fromLabel} {item.price}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-editorial text-[29px] font-normal leading-tight text-[#F5F0E8] transition-colors group-hover:text-[#C6A477]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#A89F94]">
                    {item.caption}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#F5F0E8]/10 pt-4 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C6A477]">
                  <span>{content.exploreLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
