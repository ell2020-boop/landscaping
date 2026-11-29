import { useState, useEffect } from 'react';
import { Phone, ArrowUp, Facebook, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESS_INFO } from '../data/siteData';

export default function Footer() {
  const [showFloating, setShowFloating] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowFloating(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-[#0E1F16] text-[#D5DDD8] border-t border-white/10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-2.5">
              <p className="font-serif text-2xl font-semibold uppercase tracking-wide text-white">
                {BUSINESS_INFO.name}
              </p>
              <p className="text-sm text-[#A9E34B]">{BUSINESS_INFO.bioTagline}</p>
              <p className="text-sm text-[#D5DDD8]/80 max-w-sm">
                We serve homeowners across the {BUSINESS_INFO.serviceArea}. Call or text me at{' '}
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-white font-medium underline underline-offset-4 decoration-[#74B816]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                .
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-sm font-semibold text-white mb-3">Quick Links</p>
              <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-white transition-colors">
                    Before &amp; After
                  </a>
                </li>
                <li>
                  <a href="#stories" className="hover:text-white transition-colors">
                    Customer Story
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Get a Quote
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-sm font-semibold text-white">Connect</p>
              <div className="flex flex-col gap-2.5 text-sm">
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Facebook className="w-4 h-4 text-[#8AD424]" />
                  <span>Facebook Page</span>
                </a>
                <a
                  href={BUSINESS_INFO.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#8AD424]" />
                  <span>Message Me on Messenger</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D5DDD8]/70">
            <p>
              © {new Date().getFullYear()} {BUSINESS_INFO.name} · {BUSINESS_INFO.serviceArea}
            </p>
            <p>Call or Text for a Quote · {BUSINESS_INFO.phoneDisplay}</p>
          </div>
        </motion.div>
      </footer>

      {/* Floating Call/Text & Back-to-Top Controls */}
      <AnimatePresence>
        {showFloating && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5"
          >
            <motion.a
              href={BUSINESS_INFO.phoneHref}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#74B816] text-[#0E1F16] font-semibold text-sm shadow-lg hover:bg-[#8AD424] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Call</span>
            </motion.a>

            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.94 }}
              aria-label="Back to top"
              className="w-10 h-10 rounded-full bg-[#14291E] text-white border border-white/15 shadow-lg flex items-center justify-center hover:bg-[#1E3D2D] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
