import { ArrowUpRight } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/data/ashvas';

export function MinimalFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-[rgba(197,155,56,0.28)] bg-white text-[#171410]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-[rgba(197,155,56,0.22)]">
          <div className="space-y-2">
            <h2 className="font-editorial text-4xl sm:text-5xl tracking-[-0.03em] leading-none text-[#171410]">
              Ashvas <span className="italic text-[#C59B38]">Events</span>
            </h2>
            <p className="text-sm text-[#766D60]">
              Machabollaram, Hyderabad · Up to 8 celebrations a day.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[13px]">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="minimal-link text-[#171410] hover:text-[#96701D]"
            >
              {BRAND.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppUrl(
                'Hello Ashvas Events! I would like to inquire about styling an upcoming ceremony in Hyderabad.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="minimal-link text-[#96701D] font-medium"
            >
              WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${BRAND.email}`}
              className="minimal-link text-[#171410] hover:text-[#96701D]"
            >
              {BRAND.email}
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="minimal-link text-[#171410] hover:text-[#96701D]"
            >
              Instagram <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={BRAND.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="minimal-link text-[#766D60] hover:text-[#96701D]"
            >
              Directions <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11.5px] text-[#766D60]">
          <span>© {new Date().getFullYear()} {BRAND.legalName}</span>
          <span>{BRAND.address}</span>
        </div>
      </div>
    </footer>
  );
}
