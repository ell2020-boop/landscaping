import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { BUSINESS_INFO } from '../data/siteData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Stories', href: '#stories' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#E6DFCE] text-[#1E2420] shadow-sm'
          : 'bg-transparent text-white'
      }`}
    >
      {/* Smooth Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#74B816] origin-left pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Wordmark with Live Demo Site tiny text */}
        <motion.a
          href="#top"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.15 }}
          className="flex flex-col justify-center shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#74B816] rounded"
        >
          <span className="font-serif text-lg sm:text-xl font-semibold uppercase tracking-wide whitespace-nowrap leading-none">
            {BUSINESS_INFO.name}
          </span>
          <span
            className={`text-[10px] sm:text-[11px] font-sans font-medium tracking-wider uppercase transition-colors duration-200 flex items-center gap-1.5 mt-1 ${
              scrolled || mobileOpen ? 'text-[#29523D]' : 'text-[#A9E34B]'
            }`}
          >
            <span
              className="inline-block w-1.5 h-1.5 rounded-full bg-[#74B816] animate-pulse shrink-0"
              aria-hidden="true"
            />
            Live Demo Site
          </span>
        </motion.a>

        {/* Zone 2: Clean Single-line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              whileHover={{ y: -1.5 }}
              transition={{ duration: 0.15 }}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#74B816] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#74B816] rounded ${
                scrolled
                  ? 'text-[#3D4741] hover:text-[#14291E]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </motion.a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 22 }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 bg-[#74B816] text-[#0E1F16] hover:bg-[#8AD424] shadow-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#74B816]"
          >
            Get a Free Quote
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-[#74B816] ${
              scrolled || mobileOpen
                ? 'text-[#14291E] hover:bg-[#E6DFCE]/60'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#FAF7F0] border-b border-[#E6DFCE] px-4 pt-2 pb-5 shadow-md"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.04 }}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-3 rounded-lg text-base font-medium text-[#1E2420] hover:bg-[#F3EEE2] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="pt-2">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center w-full px-5 py-3 rounded-lg text-base font-semibold bg-[#14291E] text-[#FAF7F0] hover:bg-[#1E3D2D] transition-colors"
                >
                  Get a Free Quote
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
