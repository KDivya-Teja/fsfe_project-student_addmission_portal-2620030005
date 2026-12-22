import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/campusContent';

/**
 * Accessible FAQ accordion explaining browser storage, draft resuming,
 * editing, Pending status, and printing.
 */
export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 bg-[#F4EFE6] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left column heading */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8D6B22] uppercase">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0F1D36]">
              Common questions about applying.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#475569]">
              Everything you need to know about how this admissions portal works, how
              your draft is saved locally, and how to print your application summary.
            </p>
          </div>

          {/* Right column accordion */}
          <div className="divide-y divide-[#DDD3C1] border-t border-b border-[#DDD3C1] lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(item.id)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[#0F1D36] transition-colors hover:text-[#8D6B22]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-[#8D6B22] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="pb-6 pr-8 text-sm leading-relaxed text-[#334155]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
