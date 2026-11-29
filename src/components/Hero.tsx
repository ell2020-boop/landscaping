import { useRef } from 'react';
import { Phone, ArrowRight, Leaf, MapPin, ChevronDown } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { BUSINESS_INFO } from '../data/siteData';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.16]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.15]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center overflow-hidden bg-[#0E1F16] text-white"
    >
      {/* Parallax Real Video Background */}
      <motion.div
        style={{ y: videoY, scale: videoScale }}
        className="absolute inset-0 will-change-transform pointer-events-none"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/media/photos/hero-poster.jpg"
          className="w-full h-full object-cover"
          aria-hidden="true"
        >
          <source src="/media/videos/hero-loop.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Measured Contrast Scrim */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0E1F16]/85 via-[#0E1F16]/60 to-[#0E1F16]/90 pointer-events-none"
        aria-hidden="true"
      />

      {/* Animated Floating Botanical Leaf Accents */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1, y: [0, -12, 0], rotate: [0, 6, 0] }}
        transition={{
          opacity: { duration: 0.8 },
          scale: { duration: 0.8 },
          y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="hidden md:block absolute top-28 right-10 lg:right-16 text-[#8AD424]/30 pointer-events-none"
      >
        <Leaf className="w-20 h-20 stroke-[1.25]" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1, y: [0, 10, 0], rotate: [-12, -4, -12] }}
        transition={{
          opacity: { duration: 0.9, delay: 0.2 },
          scale: { duration: 0.9, delay: 0.2 },
          y: { duration: 7.5, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="hidden md:block absolute bottom-24 left-10 lg:left-16 text-[#8AD424]/20 pointer-events-none"
      >
        <Leaf className="w-16 h-16 stroke-[1.25]" />
      </motion.div>

      {/* Foreground Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base font-semibold tracking-wide text-[#A9E34B] mb-5"
        >
          {BUSINESS_INFO.bioTagline}
        </motion.p>

        <h1 className="font-serif text-[clamp(2.5rem,5.5vw,4.5rem)] font-semibold uppercase leading-[1.08] tracking-wide text-white max-w-4xl mx-auto mb-6">
          <motion.span
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="block"
          >
            Every Yard Matters Because
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="block text-[#B5EE5A]"
          >
            Every Customer Matters
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg text-[#EAE6DC] leading-relaxed max-w-2xl mx-auto mb-9"
        >
          Welcome to {BUSINESS_INFO.name}. We serve homeowners across the {BUSINESS_INFO.serviceArea}{' '}
          with reliable tree pruning, planting, overgrown yard cleanups, and careful hedge &amp;
          lawn care.
        </motion.p>

        {/* Primary & Secondary Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href={BUSINESS_INFO.phoneHref}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#74B816] text-[#0E1F16] font-semibold text-base shadow-lg hover:bg-[#8AD424] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8AD424]"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>Call or Text {BUSINESS_INFO.phoneDisplay}</span>
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/25 text-white font-semibold text-base hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.a>
        </motion.div>

        {/* Clean Unboxed Service Area & Direct Quote Metadata */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.54 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-white/75"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#8AD424]" />
            Serving the {BUSINESS_INFO.serviceArea}
          </span>
          <span aria-hidden="true">·</span>
          <span>Call, Text, or Message Me on Facebook for a Quote</span>
        </motion.div>
      </motion.div>

      {/* Animated Scroll Cue */}
      <motion.a
        href="#about"
        aria-label="Scroll down to learn more"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85, y: [0, 7, 0] }}
        transition={{
          opacity: { delay: 0.8, duration: 0.5 },
          y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/75 hover:text-[#A9E34B] transition-colors p-2"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.a>
    </section>
  );
}
