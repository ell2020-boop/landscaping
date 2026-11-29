import { Quote, Leaf, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CUSTOMER_STORY, BUSINESS_INFO } from '../data/siteData';

export default function CustomerStories() {
  return (
    <section id="stories" className="py-20 sm:py-28 bg-[#FAF7F0] text-[#1E2420]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <div className="inline-flex items-center gap-2 text-sm font-medium text-[#29523D] mb-3">
            <Leaf className="w-4 h-4 text-[#74B816]" />
            <span>Customer Story</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold uppercase tracking-wide text-[#14291E] leading-[1.12] mb-3">
            A Real Moment <span className="text-[#29523D]">from the Field</span>
          </h2>
          <p className="text-base sm:text-lg text-[#3D4741] leading-relaxed">
            Here is a real story from my work in the CSRA that shows what showing up and doing the
            job right looks like.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Featured Real Story Card */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 p-7 sm:p-10 rounded-2xl bg-[#F3EEE2] border border-[#E6DFCE] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 text-xs font-medium text-[#29523D] mb-4">
                <motion.span
                  initial={{ rotate: -10, scale: 0.8 }}
                  whileInView={{ rotate: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 200, damping: 16 }}
                >
                  <Quote className="w-5 h-5 text-[#74B816] shrink-0" />
                </motion.span>
                <span>{CUSTOMER_STORY.eyebrow}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14291E] leading-snug mb-6">
                {CUSTOMER_STORY.headline}
              </h3>

              <div className="space-y-4 text-base text-[#3D4741] leading-relaxed">
                {CUSTOMER_STORY.paragraphs.map((para, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.45, delay: i * 0.08 }}
                  >
                    {para}
                  </motion.p>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E6DFCE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="font-serif text-lg italic font-semibold text-[#14291E]">
                {CUSTOMER_STORY.closingLine}
              </p>
              <motion.a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 2 }}
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#29523D] hover:text-[#14291E] underline underline-offset-4 decoration-[#74B816] whitespace-nowrap shrink-0"
              >
                <span>Read on Facebook</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.article>

          {/* Right Column: Action Photo */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col"
          >
            <div className="group rounded-2xl overflow-hidden bg-[#14291E] border border-[#E6DFCE] min-h-[320px] h-full">
              <img
                src="/media/photos/pole-trimmer-shrubs.jpg"
                alt="Trimming tall overgrown foliage with a telescopic pole trimmer in the CSRA"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
