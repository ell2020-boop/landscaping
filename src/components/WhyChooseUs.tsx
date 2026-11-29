import { ShieldCheck, Eye, Home, Clock, Leaf } from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_ITEMS, WhyChooseItem } from '../data/siteData';

function ReasonIcon({ name }: { name: WhyChooseItem['iconName'] }) {
  switch (name) {
    case 'shield':
      return <ShieldCheck className="w-6 h-6 text-[#8AD424]" />;
    case 'eye':
      return <Eye className="w-6 h-6 text-[#8AD424]" />;
    case 'home':
      return <Home className="w-6 h-6 text-[#8AD424]" />;
    case 'clock':
      return <Clock className="w-6 h-6 text-[#8AD424]" />;
  }
}

export default function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-28 bg-[#14291E] text-white relative overflow-hidden">
      {/* Subtle Animated Botanical Accents */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: [0, 6, 0], y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block absolute -bottom-8 -right-8 text-[#74B816]/12 pointer-events-none"
      >
        <Leaf className="w-56 h-56 stroke-[1]" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        animate={{ rotate: [0, -5, 0], y: [0, 8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute top-10 right-24 text-[#74B816]/10 pointer-events-none"
      >
        <Leaf className="w-24 h-24 stroke-[1.1]" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 text-sm font-medium text-[#A9E34B] mb-3">
            <Leaf className="w-4 h-4" />
            <span>Why Call Me</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold uppercase tracking-wide text-white leading-[1.12] mb-4">
            Showing Up, Taking My Time, and{' '}
            <span className="text-[#B5EE5A]">Respecting Your Home</span>
          </h2>
          <p className="text-base sm:text-lg text-[#D5DDD8] leading-relaxed">
            Great landscaping isn’t about speed—it’s about reliability, pride in the details, and
            treating every property like somebody’s home.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                type: 'spring',
                stiffness: 120,
                damping: 18,
                delay: idx * 0.09,
              }}
              whileHover={{ y: -7, scale: 1.02 }}
              className="group p-6 rounded-2xl bg-[#1E3D2D]/70 border border-white/10 hover:border-[#8AD424]/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#0E1F16] flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-200">
                  <ReasonIcon name={item.iconName} />
                </div>
                <h3 className="font-serif text-xl font-semibold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A9E34B] italic leading-relaxed mb-3">
                  {item.lead}
                </p>
                <p className="text-sm text-[#D5DDD8] leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
