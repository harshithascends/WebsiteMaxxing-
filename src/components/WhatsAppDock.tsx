'use client';

import { useEffect, useState } from 'react';
import { Phone, X } from 'lucide-react';
import { BRAND, SERVICES, buildWhatsAppUrl } from '@/data/ashvas';

function WhatsAppIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.1Z"
      />
    </svg>
  );
}

const OPTIONS = [
  ...SERVICES.map((s) => ({ label: s.title, message: s.whatsappPrompt })),
  {
    label: 'Something else',
    message: 'Hello Ashvas Events! I have a question about decor for an upcoming function.',
  },
];

/** Instant-chat card + floating button (desktop) and Call / Chat bar (phones). */
export function WhatsAppDock() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(true);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!open) return;
    setSeen(true);
    setTyping(true);
    const t = window.setTimeout(() => setTyping(false), 1100);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Chat with Ashvas Events on WhatsApp"
          data-lenis-prevent
          className="fixed bottom-[84px] right-4 z-[80] w-[min(360px,calc(100vw-32px))] overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_rgba(23,20,16,0.22)] md:bottom-[100px] md:right-6"
        >
          <div className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white font-logo text-[13px] font-semibold text-[#96701D]">
              A
            </span>
            <div className="flex-1 leading-tight">
              <p className="text-[14px] font-semibold">{BRAND.name}</p>
              <p className="text-[11.5px] text-white/75">Chat continues on WhatsApp</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/10 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-[56vh] overflow-y-auto bg-[#EFE7DC] px-4 py-4">
            <div className="w-max max-w-[88%] rounded-xl rounded-tl-sm bg-white px-3.5 py-2.5 text-[13.5px] leading-relaxed text-[#171410] shadow-sm">
              {typing ? (
                <span className="flex gap-1 py-1.5" aria-label="Typing">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#9A9086]"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </span>
              ) : (
                <>
                  Namaste 🙏 Planning a function? Tap one below and your message is ready
                  on WhatsApp.
                </>
              )}
            </div>

            {!typing && (
              <div className="mt-3 flex flex-wrap gap-2">
                {OPTIONS.map((o) => (
                  <a
                    key={o.label}
                    href={buildWhatsAppUrl(o.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#1FAF54]/40 bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#0F7A3A] transition-colors hover:bg-[#1FAF54] hover:text-white"
                  >
                    {o.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Desktop floating button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close WhatsApp chat' : 'Chat on WhatsApp'}
        aria-expanded={open}
        className="fixed bottom-6 right-6 z-[80] hidden h-[62px] w-[62px] items-center justify-center rounded-full bg-[#1FAF54] text-white shadow-[0_14px_34px_rgba(31,175,84,0.45)] transition-transform hover:scale-105 md:flex cursor-pointer"
      >
        {open ? <X className="h-6 w-6" /> : <WhatsAppIcon className="h-7 w-7" />}
        {!seen && (
          <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#E5342B] text-[11px] font-bold ring-2 ring-white">
            1
          </span>
        )}
      </button>

      {/* Phone bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-[79] grid grid-cols-2 gap-2 border-t border-[rgba(197,155,56,0.3)] bg-white/95 px-3 pt-2 pb-[max(8px,env(safe-area-inset-bottom))] md:hidden">
        <a
          href={`tel:${BRAND.phoneRaw}`}
          className="flex h-12 items-center justify-center gap-2 rounded-full border border-[#C59B38] text-[13px] font-semibold uppercase tracking-[0.06em] text-[#96701D]"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="relative flex h-12 items-center justify-center gap-2 rounded-full bg-[#1FAF54] text-[13px] font-semibold uppercase tracking-[0.06em] text-white cursor-pointer"
        >
          <WhatsAppIcon className="h-4.5 w-4.5" />
          Chat now
          {!seen && (
            <span className="absolute right-3 top-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#E5342B] text-[10px] font-bold">
              1
            </span>
          )}
        </button>
      </div>
      {/* Keeps the footer clear of the phone bar */}
      <div className="h-[68px] md:hidden" aria-hidden="true" />
    </>
  );
}
