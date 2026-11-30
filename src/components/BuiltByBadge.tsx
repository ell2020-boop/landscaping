import { useState, useEffect, useRef } from 'react';
import { Code2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Edit your name, email, and portfolio URL here:
const BUILDER_INFO = {
  name: 'Fortune Allwell',
  email: 'fortuneallwell2020@gmail.com',
  portfolioUrl: 'https://Fortuneallwellportfolio.vercel.app',
  siteLabel: 'Landscaping',
} as const;

export default function BuiltByBadge() {
  const [hasLoadedDelayPassed, setHasLoadedDelayPassed] = useState(false);
  const [isContactVisible, setIsContactVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLButtonElement>(null);

  // Fade in 3 seconds after page load
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setHasLoadedDelayPassed(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  // Hide badge whenever the contact form is visible in the viewport
  useEffect(() => {
    const target =
      document.querySelector('#contact form') || document.getElementById('contact');
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsContactVisible(entry.isIntersecting);
      },
      { threshold: 0.02 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // Close on Escape key or click/tap outside the expanded card
  useEffect(() => {
    if (!isExpanded) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsExpanded(false);
        window.requestAnimationFrame(() => pillRef.current?.focus());
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsExpanded(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isExpanded]);

  const mailtoHref = `mailto:${BUILDER_INFO.email}?subject=${encodeURIComponent(
    `Website inquiry (from ${BUILDER_INFO.siteLabel} site)`
  )}&body=${encodeURIComponent(
    'Hi Fortune,\n\nI saw the website you built and would like to ask about getting one for my business.'
  )}`;

  const shouldShow = hasLoadedDelayPassed && !isContactVisible;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-[12px] left-[12px] z-50"
        >
          <AnimatePresence mode="wait" initial={false}>
            {!isExpanded ? (
              <motion.button
                key="collapsed-pill"
                ref={pillRef}
                type="button"
                onClick={() => setIsExpanded(true)}
                aria-label={`Built by ${BUILDER_INFO.name} — open website inquiry options`}
                aria-expanded={false}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(0,0,0,0.6)] backdrop-blur-sm text-[#F7F3E8] text-[12px] leading-none py-[7px] px-[12px] shadow-md hover:bg-[rgba(0,0,0,0.75)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3E635]"
              >
                <Code2 className="w-[14px] h-[14px] shrink-0" aria-hidden="true" />
                <span className="hidden min-[340px]:inline whitespace-nowrap">
                  Built by {BUILDER_INFO.name}
                </span>
              </motion.button>
            ) : (
              <motion.div
                key="expanded-card"
                role="dialog"
                aria-label={`Website inquiry options from ${BUILDER_INFO.name}`}
                initial={{ opacity: 0, scale: 0.9, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="w-[215px] max-w-[calc(100vw-168px)] bg-[#16241c] border border-[#F7F3E8]/20 rounded-[12px] p-[12px] shadow-xl origin-bottom-left"
              >
                <div className="flex items-start justify-between gap-2 mb-2.5">
                  <p className="text-[13px] leading-snug text-[#F7F3E8]">
                    Want a website like this for your business?
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsExpanded(false);
                      window.requestAnimationFrame(() => pillRef.current?.focus());
                    }}
                    aria-label="Close website inquiry card"
                    className="shrink-0 p-0.5 -mr-0.5 -mt-0.5 rounded text-[#F7F3E8]/70 hover:text-[#F7F3E8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3E635]"
                  >
                    <X className="w-[14px] h-[14px]" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-col gap-[6px]">
                  <a
                    href={mailtoHref}
                    className="w-full flex items-center justify-center text-center bg-[#A3E635] text-[#0F2A1D] font-medium text-[12px] leading-none p-[8px] rounded-[8px] hover:bg-[#b3ee4f] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F3E8]"
                  >
                    Email me
                  </a>
                  <a
                    href={BUILDER_INFO.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center text-center bg-transparent border border-[#F7F3E8]/40 text-[#F7F3E8] text-[12px] leading-none p-[8px] rounded-[8px] hover:border-[#F7F3E8]/70 hover:bg-white/5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3E635]"
                  >
                    View my work
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
