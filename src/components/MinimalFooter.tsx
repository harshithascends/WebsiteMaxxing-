import { Mail, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/data/ashvas';
import { AshvasLogo } from './AshvasLogo';

const WhatsAppLogo = (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
    <path
      fill="#fff"
      d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.1Z"
    />
  </svg>
);

const InstagramLogo = (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5.2" fill="none" stroke="#fff" strokeWidth="2" />
    <circle cx="12" cy="12" r="4.1" fill="none" stroke="#fff" strokeWidth="2" />
    <circle cx="17.3" cy="6.7" r="1.25" fill="#fff" />
  </svg>
);

const MapsLogo = (
  <svg viewBox="0 0 24 24" className="h-[20px] w-[20px]" aria-hidden="true">
    <path fill="#EA4335" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Z" />
    <path fill="#C5221F" d="M12 2a7 7 0 0 1 7 7c0 1.6-.7 3.5-1.7 5.4L12 9V2Z" opacity=".5" />
    <circle cx="12" cy="9" r="2.6" fill="#fff" />
  </svg>
);

const CONTACTS = [
  {
    label: `Call ${BRAND.phoneDisplay}`,
    text: BRAND.phoneDisplay,
    href: `tel:${BRAND.phoneRaw}`,
    icon: <Phone className="h-4 w-4 text-white" aria-hidden="true" />,
    badge: 'bg-[#C59B38]',
    external: false,
  },
  {
    label: 'Chat on WhatsApp',
    text: 'WhatsApp',
    href: buildWhatsAppUrl(
      'Hello Ashvas Events! I would like to inquire about styling an upcoming ceremony in Hyderabad.'
    ),
    icon: WhatsAppLogo,
    badge: 'bg-[#25D366]',
    external: true,
  },
  {
    label: `Email ${BRAND.email}`,
    text: BRAND.email,
    href: `mailto:${BRAND.email}`,
    icon: <Mail className="h-4 w-4 text-white" aria-hidden="true" />,
    badge: 'bg-[#171410]',
    external: false,
  },
  {
    label: `Instagram ${BRAND.instagramHandle}`,
    text: 'Instagram',
    href: BRAND.instagramUrl,
    icon: InstagramLogo,
    badge: 'bg-[radial-gradient(circle_at_30%_107%,#FDF497_0%,#FD5949_45%,#D6249F_60%,#285AEB_90%)]',
    external: true,
  },
  {
    label: 'Directions on Google Maps',
    text: 'Directions',
    href: BRAND.mapsUrl,
    icon: MapsLogo,
    badge: 'bg-white ring-1 ring-[rgba(197,155,56,0.3)]',
    external: true,
  },
];

export function MinimalFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-[rgba(197,155,56,0.28)] bg-white text-[#171410]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10 py-14 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-[rgba(197,155,56,0.22)]">
          <div className="space-y-3">
            <AshvasLogo variant="full" tone="light" size="md" className="items-start" />
            <p className="text-sm text-[#766D60] pt-1">
              Machabollaram, Hyderabad · Up to 8 celebrations a day.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
            {CONTACTS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                aria-label={c.label}
                {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group inline-flex items-center gap-2.5 rounded-full border border-[rgba(197,155,56,0.3)] bg-[#FFFDF8] py-1 pl-1 pr-3.5 text-[13px] whitespace-nowrap text-[#171410] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C59B38] hover:shadow-[0_10px_24px_rgba(150,112,29,0.14)]"
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${c.badge}`}
                >
                  {c.icon}
                </span>
                <span className="group-hover:text-[#96701D]">{c.text}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11.5px] text-[#766D60]">
          <span>© {new Date().getFullYear()} {BRAND.legalName}</span>
          <span>{BRAND.address}</span>
        </div>
        <p className="pt-4 text-[11.5px] text-[#766D60]">Website demo by Manoj</p>
      </div>
    </footer>
  );
}
