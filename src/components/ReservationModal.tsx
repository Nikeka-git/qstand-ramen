import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Check, CheckCircle2, Copy, Minus, Plus, X } from 'lucide-react';
import { KITCHEN_ITEMS, type Lang } from '../data/menu';
import type { SiteContent } from '../data/content';

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  content: SiteContent['reservation'];
  notedIds: string[];
  onRemoveNote: (id: string) => void;
}

const TIME_SLOTS = ['12:30', '13:30', '15:00', '17:00', '18:30', '19:30', '20:30', '21:30'];

function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  open,
  onClose,
  lang,
  content,
  notedIds,
  onRemoveNote,
}) => {
  const [date, setDate] = useState(getTodayISO);
  const [time, setTime] = useState('19:30');
  const [guests, setGuests] = useState(2);
  const [zone, setZone] = useState('candle');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const notedDishes = useMemo(
    () => KITCHEN_ITEMS.filter((item) => notedIds.includes(item.id)),
    [notedIds],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = `QS-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmationCode(randomCode);
  };

  const handleCopySummary = async () => {
    const zoneLabel = content.zones.find((z) => z.id === zone)?.label ?? zone;
    const dishesText = notedDishes.map((d) => d.name[lang]).join(', ');
    const summary = [
      `Q Stand Ramen & Noodles (${confirmationCode})`,
      `${content.dateLabel}: ${date} · ${time}`,
      `${content.guestsLabel}: ${guests}`,
      `${content.zoneLabel}: ${zoneLabel}`,
      name ? `${content.nameLabel}: ${name}` : '',
      phone ? `${content.phoneLabel}: ${phone}` : '',
      dishesText ? `${content.notedDishesLabel}: ${dishesText}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      // ignore in sandboxed contexts
    }
    setCopiedSummary(true);
    window.setTimeout(() => setCopiedSummary(false), 2200);
  };

  const handleReset = () => {
    setConfirmationCode(null);
    setCopiedSummary(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-end bg-[#0D0C0B]/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={confirmationCode ? content.confirmTitle : content.title}
            className="flex h-full w-full max-w-[500px] flex-col border-l border-[#C6A477]/20 bg-[#12100E] shadow-[0_0_80px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-[#F5F0E8]/12 px-6 py-6 sm:px-8">
              <div>
                <p className="text-[10.5px] font-semibold tracking-[0.26em] uppercase text-[#C6A477]">
                  {content.eyebrow}
                </p>
                <h2 className="mt-1 font-editorial text-3xl font-light text-[#F5F0E8]">
                  {confirmationCode ? content.confirmTitle : content.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F0E8]/18 text-[#F5F0E8] hover:border-[#C6A477] hover:text-[#C6A477] cursor-pointer"
                aria-label={content.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
              {confirmationCode ? (
                <div className="flex h-full flex-col justify-between gap-8">
                  <div className="space-y-6">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <p className="text-[14.5px] leading-[1.7] text-[#A89F94]">
                      {content.confirmSub}
                    </p>

                    <div className="rounded-[6px] border border-[#C6A477]/30 bg-[#191714] p-6">
                      <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C6A477]">
                        {content.codeLabel}
                      </p>
                      <p className="mt-1 font-mono text-3xl font-semibold tracking-[0.08em] text-[#F5F0E8]">
                        {confirmationCode}
                      </p>

                      <div className="mt-5 space-y-2 border-t border-[#F5F0E8]/10 pt-4 text-[13.5px] text-[#F5F0E8]/85">
                        <p>
                          <span className="text-[#A89F94]">{content.dateLabel}:</span> {date} ·{' '}
                          {time}
                        </p>
                        <p>
                          <span className="text-[#A89F94]">{content.guestsLabel}:</span> {guests}
                        </p>
                        <p>
                          <span className="text-[#A89F94]">{content.zoneLabel}:</span>{' '}
                          {content.zones.find((z) => z.id === zone)?.label}
                        </p>
                        {name && (
                          <p>
                            <span className="text-[#A89F94]">{content.nameLabel}:</span> {name}
                          </p>
                        )}
                        {notedDishes.length > 0 && (
                          <p className="pt-1 text-[#C6A477]">
                            {notedDishes.map((d) => d.name[lang]).join(' · ')}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C84B31] py-3.5 text-[12px] font-semibold tracking-[0.16em] uppercase text-[#F5F0E8] hover:bg-[#DF5A3E] cursor-pointer"
                    >
                      {copiedSummary ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      <span>{copiedSummary ? content.copied : content.copyCode}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full rounded-full border border-[#F5F0E8]/18 py-3 text-[11.5px] font-semibold tracking-[0.16em] uppercase text-[#A89F94] hover:border-[#F5F0E8]/40 hover:text-[#F5F0E8] cursor-pointer"
                    >
                      {content.newBooking}
                    </button>
                  </div>
                </div>
              ) : (
                <form id="reservation-form" onSubmit={handleSubmit} className="space-y-6">
                  <p className="text-[13.5px] leading-[1.65] text-[#A89F94]">
                    {content.subtitle}
                  </p>

                  {/* Date & Guests */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#C6A477]">
                        {content.dateLabel}
                      </label>
                      <div className="relative">
                        <Calendar className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A89F94]" />
                        <input
                          type="date"
                          value={date}
                          min={getTodayISO()}
                          onChange={(e) => setDate(e.target.value)}
                          required
                          className="w-full rounded-[4px] border border-[#F5F0E8]/15 bg-[#191714] py-2.5 pl-10 pr-3 text-[13.5px] text-[#F5F0E8] focus:border-[#C6A477] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#C6A477]">
                        {content.guestsLabel}
                      </label>
                      <div className="flex items-center justify-between rounded-[4px] border border-[#F5F0E8]/15 bg-[#191714] px-2 py-1.5">
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.max(1, g - 1))}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#F5F0E8] hover:bg-[#F5F0E8]/10 cursor-pointer"
                          aria-label="Decrease guests"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="text-[13.5px] font-medium text-[#F5F0E8]">
                          {guests} {guests === 1 ? content.guestSingular : content.guestPlural}
                        </span>
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.min(10, g + 1))}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#F5F0E8] hover:bg-[#F5F0E8]/10 cursor-pointer"
                          aria-label="Increase guests"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div>
                    <label className="mb-2 block text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#C6A477]">
                      {content.timeLabel}
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTime(slot)}
                          className={`rounded-[4px] border py-2 text-[12.5px] font-medium tabular-price transition-colors cursor-pointer ${
                            time === slot
                              ? 'border-[#C84B31] bg-[#C84B31] text-[#F5F0E8]'
                              : 'border-[#F5F0E8]/14 bg-[#191714] text-[#A89F94] hover:border-[#F5F0E8]/35 hover:text-[#F5F0E8]'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Seating Zone */}
                  <div>
                    <label className="mb-2 block text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#C6A477]">
                      {content.zoneLabel}
                    </label>
                    <div className="space-y-2">
                      {content.zones.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setZone(item.id)}
                          className={`flex w-full items-center justify-between rounded-[4px] border px-4 py-3 text-left transition-colors cursor-pointer ${
                            zone === item.id
                              ? 'border-[#C6A477] bg-[#C6A477]/12'
                              : 'border-[#F5F0E8]/12 bg-[#191714] hover:border-[#F5F0E8]/30'
                          }`}
                        >
                          <div>
                            <p className="text-[13.5px] font-medium text-[#F5F0E8]">{item.label}</p>
                            <p className="text-[11.5px] text-[#A89F94]">{item.desc}</p>
                          </div>
                          <span
                            className={`h-3.5 w-3.5 rounded-full border ${
                              zone === item.id
                                ? 'border-[#C84B31] bg-[#C84B31]'
                                : 'border-[#F5F0E8]/30'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Noted Dishes */}
                  {notedDishes.length > 0 && (
                    <div>
                      <label className="mb-2 block text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#C6A477]">
                        {content.notedDishesLabel}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {notedDishes.map((dish) => (
                          <span
                            key={dish.id}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A477]/35 bg-[#191714] px-3 py-1 text-[11.5px] text-[#F5F0E8]"
                          >
                            {dish.name[lang]}
                            <button
                              type="button"
                              onClick={() => onRemoveNote(dish.id)}
                              className="text-[#A89F94] hover:text-[#C84B31] cursor-pointer"
                              aria-label="Remove dish note"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Guest Name & Phone */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#C6A477]">
                        {content.nameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={content.namePlaceholder}
                        className="w-full rounded-[4px] border border-[#F5F0E8]/15 bg-[#191714] px-3.5 py-2.5 text-[13.5px] text-[#F5F0E8] placeholder:text-[#A89F94]/60 focus:border-[#C6A477] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#C6A477]">
                        {content.phoneLabel}
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={content.phonePlaceholder}
                        className="w-full rounded-[4px] border border-[#F5F0E8]/15 bg-[#191714] px-3.5 py-2.5 text-[13.5px] text-[#F5F0E8] placeholder:text-[#A89F94]/60 focus:border-[#C6A477] focus:outline-none"
                      />
                    </div>
                  </div>

                  <p className="text-[11.5px] leading-[1.6] text-[#A89F94]/80">
                    {content.demoNote}
                  </p>
                </form>
              )}
            </div>

            {/* Footer Submit Button */}
            {!confirmationCode && (
              <div className="border-t border-[#F5F0E8]/12 px-6 py-5 sm:px-8">
                <button
                  type="submit"
                  form="reservation-form"
                  className="w-full rounded-full bg-[#C84B31] py-3.5 text-[12px] font-semibold tracking-[0.16em] uppercase text-[#F5F0E8] transition-colors hover:bg-[#DF5A3E] cursor-pointer"
                >
                  {content.submitLabel}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
