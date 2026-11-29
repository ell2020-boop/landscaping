import { useState } from 'react';
import { ChevronDown, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_ITEMS, BUSINESS_INFO } from '../data/siteData';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#FAF7F0] text-[#1E2420] border-t border-[#E6DFCE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Sticky Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#29523D] mb-3">
              <Leaf className="w-4 h-4 text-[#74B816]" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold uppercase tracking-wide text-[#14291E] leading-[1.12] mb-4">
              Common Questions About{' '}
              <span className="text-[#29523D]">Working With Me</span>
            </h2>
            <p className="text-base sm:text-lg text-[#3D4741] leading-relaxed">
              Straightforward answers about how we serve homeowners across the{' '}
              {BUSINESS_INFO.serviceArea}, how to get a quote, and the yard work I take on.
            </p>
          </motion.div>

          {/* Right Column: Accessible Accordion List */}
          <div className="lg:col-span-7 space-y-3.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.05, 0.25),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="rounded-2xl bg-[#F3EEE2] border border-[#E6DFCE] overflow-hidden transition-shadow hover:shadow-sm"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 min-h-[56px] cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#74B816]"
                    >
                      <div className="space-y-1 pr-2">
                        <span className="block text-xs font-medium text-[#29523D]">
                          {item.category}
                        </span>
                        <span className="block font-serif text-lg sm:text-xl font-semibold text-[#14291E] leading-snug">
                          {item.question}
                        </span>
                      </div>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#14291E] text-[#8AD424]'
                            : 'bg-[#FAF7F0] text-[#14291E]'
                        }`}
                      >
                        <ChevronDown className="w-5 h-5" />
                      </motion.span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1 border-t border-[#E6DFCE]/70 text-sm sm:text-base text-[#3D4741] leading-relaxed">
                          <p>{item.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
