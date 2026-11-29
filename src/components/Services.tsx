import { Trees, Sprout, Shovel, Scissors, Leaf, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES, BUSINESS_INFO, ServiceItem } from '../data/siteData';

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  switch (name) {
    case 'trees':
      return <Trees className="w-6 h-6 text-[#14291E]" />;
    case 'sprout':
      return <Sprout className="w-6 h-6 text-[#14291E]" />;
    case 'shovel':
      return <Shovel className="w-6 h-6 text-[#14291E]" />;
    case 'scissors':
      return <Scissors className="w-6 h-6 text-[#14291E]" />;
  }
}

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-[#F3EEE2] text-[#1E2420] relative overflow-hidden">
      {/* Subtle Drifting Leaf Accent */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute top-14 right-12 text-[#29523D]/10 pointer-events-none"
      >
        <Leaf className="w-28 h-28 stroke-[1]" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 text-sm font-medium text-[#29523D] mb-3">
            <Leaf className="w-4 h-4 text-[#74B816]" />
            <span>What I Do</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold uppercase tracking-wide text-[#14291E] leading-[1.12] mb-4">
            Hands-On Landscaping Built{' '}
            <span className="text-[#29523D]">Around Your Property</span>
          </h2>
          <p className="text-base sm:text-lg text-[#3D4741] leading-relaxed">
            Every service I offer comes from the real work I do across the{' '}
            {BUSINESS_INFO.serviceArea}—taking the time to do each job right.
          </p>
        </motion.div>

        {/* Animated Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                type: 'spring',
                stiffness: 120,
                damping: 18,
                delay: index * 0.09,
              }}
              whileHover={{ y: -7, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="group p-7 sm:p-8 rounded-2xl bg-[#FAF7F0] border border-[#E6DFCE] shadow-sm hover:shadow-lg transition-shadow duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#74B816]/20 flex items-center justify-center shrink-0 group-hover:bg-[#74B816]/35 group-hover:scale-110 group-hover:rotate-3 transition-all duration-200">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <span className="font-serif text-2xl font-semibold text-[#29523D]/40 group-hover:text-[#74B816] transition-colors tabular-nums">
                    {service.number}.
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#14291E] mb-3">
                  {service.title}
                </h3>
                <p className="text-base text-[#1E2420] font-medium leading-relaxed mb-2.5">
                  {service.summary}
                </p>
                <p className="text-sm sm:text-base text-[#3D4741] leading-relaxed">
                  {service.details}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E6DFCE] flex items-center justify-between gap-4 text-sm">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#14291E] hover:text-[#29523D] underline underline-offset-4 decoration-[#74B816] transition-colors whitespace-nowrap"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
                <span className="text-xs text-[#637068] whitespace-nowrap">
                  Call or Text for a Quote
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
