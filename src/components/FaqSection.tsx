import { Plus } from 'lucide-react';
import { FAQS } from '@/data/ashvas';

export function FaqSection() {
  return (
    <section
      id="faq"
      className="border-t border-[rgba(197,155,56,0.22)] bg-[#FAF7F0] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <h2 className="font-editorial text-[clamp(34px,4.5vw,54px)] leading-[0.98] tracking-[-0.03em] text-[#171410]">
            Families <span className="italic text-[#C59B38]">ask</span>
          </h2>
          <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-[#766D60]">
            Quick answers before you message us. Anything else, ask on WhatsApp.
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-[rgba(197,155,56,0.22)] border-y border-[rgba(197,155,56,0.22)]">
          {FAQS.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left [&::-webkit-details-marker]:hidden">
                <span className="font-editorial text-[clamp(18px,1.8vw,22px)] leading-snug text-[#171410] group-open:text-[#96701D]">
                  {faq.question}
                </span>
                <Plus
                  className="mt-1 h-4 w-4 shrink-0 text-[#C59B38] transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-[#433C33]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
