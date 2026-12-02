import { ArrowUpRight } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/data/ashvas';

export function MinimalFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-[rgba(14,15,20,0.12)] bg-[#F2EEE6] text-[#0E0F14]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-[rgba(14,15,20,0.1)]">
          <div className="space-y-2">
            <h2 className="font-editorial text-4xl sm:text-5xl tracking-[-0.03em] leading-none">
              Ashvas <span className="italic text-[#B58E43]">Events</span>
            </h2>
            <p className="text-sm text-[#6C6D74]">
              Machabollaram, Hyderabad · Up to 8 celebrations a day.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[13px]">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="minimal-link text-[#0E0F14]"
            >
              {BRAND.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppUrl(
                'Hello Ashvas Events! I would like to inquire about styling an upcoming ceremony in Hyderabad.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="minimal-link text-[#0E0F14]"
            >
              WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${BRAND.email}`}
              className="minimal-link text-[#0E0F14]"
            >
              {BRAND.email}
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="minimal-link text-[#0E0F14]"
            >
              Instagram <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={BRAND.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="minimal-link text-[#6C6D74] hover:text-[#0E0F14]"
            >
              Directions <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11.5px] text-[#6C6D74]">
          <span>© {new Date().getFullYear()} {BRAND.legalName}</span>
          <span>{BRAND.address}</span>
        </div>
      </div>
    </footer>
  );
}
