import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Check, Flame, Plus, Sparkles, UtensilsCrossed, X } from 'lucide-react';
import type { Lang, MenuItem } from '../data/menu';
import type { SiteContent } from '../data/content';

interface DishModalProps {
  dish: MenuItem | null;
  lang: Lang;
  content: SiteContent['menu'];
  isNoted: boolean;
  onToggleNote: (id: string) => void;
  onClose: () => void;
}

export const DishModal: React.FC<DishModalProps> = ({
  dish,
  lang,
  content,
  isNoted,
  onToggleNote,
  onClose,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (dish) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dish, onClose]);

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0C0B]/82 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={dish.name[lang]}
            className="relative w-full max-w-[640px] overflow-hidden rounded-[6px] border border-[#C6A477]/25 bg-[#161412] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)]"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F0E8]/20 bg-[#0D0C0B]/70 text-[#F5F0E8] backdrop-blur-md transition-colors hover:border-[#C6A477] hover:text-[#C6A477] cursor-pointer"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            {dish.image && (
              <div className="relative flex h-60 sm:h-72 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#26211C_0%,#161412_72%)] p-5 sm:p-6">
                <img
                  src={dish.image}
                  alt={dish.name[lang]}
                  className="relative z-10 h-full w-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#161412] to-transparent" />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {dish.tags?.map((tag) => (
                  <span
                    key={tag}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase ${
                      tag === 'spicy'
                        ? 'bg-[#C84B31]/22 text-[#FF8C73]'
                        : 'bg-[#C6A477]/20 text-[#D8B98E]'
                    }`}
                  >
                    {tag === 'spicy' ? (
                      <Flame className="h-3 w-3" />
                    ) : (
                      <Sparkles className="h-3 w-3" />
                    )}
                    {content.tags[tag]}
                  </span>
                ))}
                {dish.weight && (
                  <span className="rounded-full border border-[#F5F0E8]/14 px-2.5 py-0.5 text-[10px] text-[#A89F94]">
                    {dish.weight[lang]}
                  </span>
                )}
                {dish.calories && (
                  <span className="rounded-full border border-[#F5F0E8]/14 px-2.5 py-0.5 text-[10px] text-[#A89F94]">
                    {dish.calories} {content.kcalUnit}
                  </span>
                )}
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-editorial text-3xl sm:text-[34px] font-normal leading-tight text-[#F5F0E8]">
                    {dish.name[lang]}
                  </h3>
                  {lang !== 'tr' && (
                    <p className="mt-1 text-[11px] font-medium tracking-[0.16em] uppercase text-[#C6A477]/80">
                      {dish.originalName}
                    </p>
                  )}
                </div>
                <p className="tabular-price shrink-0 font-editorial text-3xl font-medium text-[#F5F0E8]">
                  {dish.price} <span className="text-2xl text-[#C6A477]">₺</span>
                </p>
              </div>

              <p className="mt-4 text-[14.5px] leading-[1.72] text-[#F5F0E8]/82">
                {dish.description[lang]}
              </p>

              <div className="mt-6 space-y-3 border-t border-[#F5F0E8]/12 pt-5">
                {dish.allergens && dish.allergens.length > 0 && (
                  <div className="flex items-start gap-2.5 text-[13px] text-[#A89F94]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A477]" />
                    <span>
                      <strong className="font-medium text-[#F5F0E8]">
                        {content.allergensLabel}:
                      </strong>{' '}
                      {dish.allergens.map((a) => a[lang]).join(', ')}
                    </span>
                  </div>
                )}

                {dish.pairing && (
                  <div className="flex items-start gap-2.5 text-[13px] text-[#A89F94]">
                    <UtensilsCrossed className="mt-0.5 h-4 w-4 shrink-0 text-[#C84B31]" />
                    <span>
                      <strong className="font-medium text-[#F5F0E8]">
                        {content.pairingLabel}:
                      </strong>{' '}
                      {dish.pairing[lang]}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onToggleNote(dish.id)}
                  className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[12px] font-semibold tracking-[0.14em] uppercase transition-all cursor-pointer ${
                    isNoted
                      ? 'bg-[#253328] text-emerald-300 border border-emerald-500/35'
                      : 'bg-[#C84B31] text-[#F5F0E8] hover:bg-[#DF5A3E]'
                  }`}
                >
                  {isNoted ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  <span>{isNoted ? content.addedToNote : content.noteForReservation}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
