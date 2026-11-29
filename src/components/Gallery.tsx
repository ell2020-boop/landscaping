import { useState, useRef, useEffect, useCallback } from 'react';
import {
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  Image as ImageIcon,
  Film,
  Leaf,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BEFORE_AFTER_PAIRS,
  GALLERY_ITEMS,
  GalleryMediaItem,
} from '../data/siteData';

type FilterTab = 'all' | 'photo' | 'video';

export default function Gallery() {
  const [activePairIdx, setActivePairIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const sliderContainerRef = useRef<HTMLDivElement>(null);

  const [filter, setFilter] = useState<FilterTab>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryMediaItem | null>(null);

  const activePair = BEFORE_AFTER_PAIRS[activePairIdx];

  const filteredItems = GALLERY_ITEMS.filter((item) =>
    filter === 'all' ? true : item.type === filter
  );

  const updateSliderFromClientX = useCallback((clientX: number) => {
    const el = sliderContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, Math.round(pct))));
  }, []);

  useEffect(() => {
    if (!isDragging) return;
    const onPointerMove = (e: PointerEvent) => updateSliderFromClientX(e.clientX);
    const onPointerUp = () => setIsDragging(false);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [isDragging, updateSliderFromClientX]);

  const navigateLightbox = useCallback(
    (dir: -1 | 1) => {
      if (!lightboxItem) return;
      const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
      if (idx === -1) return;
      const nextIdx = (idx + dir + filteredItems.length) % filteredItems.length;
      setLightboxItem(filteredItems[nextIdx]);
    },
    [lightboxItem, filteredItems]
  );

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
      if (e.key === 'ArrowRight') navigateLightbox(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, navigateLightbox]);

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FAF7F0] text-[#1E2420]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#29523D] mb-3">
              <Leaf className="w-4 h-4 text-[#74B816]" />
              <span>My Work in the CSRA</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold uppercase tracking-wide text-[#14291E] leading-[1.12] mb-3">
              Before &amp; After{' '}
              <span className="text-[#29523D]">Transformations</span>
            </h2>
            <p className="text-base sm:text-lg text-[#3D4741] leading-relaxed">
              Every photo and video here is from my own work in the CSRA. Drag the slider to see
              overgrown yards before and after I cleaned them up.
            </p>
          </div>
        </motion.div>

        {/* Interactive Before / After Comparison Slider */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 p-5 sm:p-8 rounded-2xl bg-[#F3EEE2] border border-[#E6DFCE]"
        >
          {/* Pair Selector Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {BEFORE_AFTER_PAIRS.map((pair, idx) => (
              <motion.button
                key={pair.id}
                type="button"
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setActivePairIdx(idx);
                  setSliderPos(50);
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#74B816] ${
                  idx === activePairIdx
                    ? 'bg-[#14291E] text-[#FAF7F0] shadow-sm'
                    : 'bg-[#FAF7F0] text-[#3D4741] hover:text-[#14291E] border border-[#E6DFCE]'
                }`}
              >
                {pair.title}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePair.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
            >
              {/* Draggable Comparison Frame */}
              <div className="lg:col-span-8">
                <div
                  ref={sliderContainerRef}
                  onPointerDown={(e) => {
                    setIsDragging(true);
                    updateSliderFromClientX(e.clientX);
                  }}
                  className="relative aspect-[16/10] w-full rounded-xl overflow-hidden select-none cursor-ew-resize bg-[#14291E] shadow-md touch-none"
                >
                  <img
                    src={activePair.afterSrc}
                    alt={activePair.afterAlt}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                  >
                    <img
                      src={activePair.beforeSrc}
                      alt={activePair.beforeAlt}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>

                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#0E1F16]/80 text-white text-xs font-semibold tracking-wide pointer-events-none">
                    Before
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#74B816] text-[#0E1F16] text-xs font-semibold tracking-wide pointer-events-none">
                    After
                  </span>

                  <div
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.45)] pointer-events-none"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <motion.div
                      animate={isDragging ? { scale: 1.12 } : { scale: [1, 1.07, 1] }}
                      transition={
                        isDragging
                          ? { duration: 0.15 }
                          : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
                      }
                      className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-[#14291E] shadow-lg flex items-center justify-center border-2 border-[#74B816]"
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                    </motion.div>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-3">
                  <span className="text-xs font-medium text-[#637068]">Before</span>
                  <input
                    type="range"
                    min={4}
                    max={96}
                    value={sliderPos}
                    onChange={(e) => setSliderPos(Number(e.target.value))}
                    aria-label={`Before and after slider for ${activePair.title}`}
                    className="w-full accent-[#14291E] cursor-pointer"
                  />
                  <span className="text-xs font-medium text-[#14291E]">After</span>
                </div>
              </div>

              {/* Active Pair Details */}
              <div className="lg:col-span-4 space-y-4">
                <p className="text-xs font-medium text-[#29523D]">{activePair.locationLabel}</p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14291E]">
                  {activePair.title}
                </h3>
                <p className="text-base text-[#3D4741] leading-relaxed">
                  {activePair.description}
                </p>
                <div className="pt-2">
                  <motion.a
                    href="#contact"
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#14291E] text-[#FAF7F0] text-sm font-semibold hover:bg-[#1E3D2D] transition-colors"
                  >
                    Get a Quote
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Photo & Video Gallery Header + Filter Controls */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
        >
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14291E]">
              Project Photos &amp; Field Videos
            </h3>
            <p className="text-sm text-[#637068] mt-1">
              Click any photo or video to view full screen.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery media"
            className="inline-flex items-center gap-1 p-1 bg-[#F3EEE2] border border-[#E6DFCE] rounded-lg self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#14291E] text-white shadow-sm'
                  : 'text-[#3D4741] hover:text-[#14291E]'
              }`}
            >
              All ({GALLERY_ITEMS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'photo'}
              onClick={() => setFilter('photo')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'photo'
                  ? 'bg-[#14291E] text-white shadow-sm'
                  : 'text-[#3D4741] hover:text-[#14291E]'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              Photos ({GALLERY_ITEMS.filter((i) => i.type === 'photo').length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'video'}
              onClick={() => setFilter('video')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'video'
                  ? 'bg-[#14291E] text-white shadow-sm'
                  : 'text-[#3D4741] hover:text-[#14291E]'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              Videos ({GALLERY_ITEMS.filter((i) => i.type === 'video').length})
            </button>
          </div>
        </motion.div>

        {/* Responsive Animated Photo & Video Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.button
                layout
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                initial={{ opacity: 0, y: 22, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  type: 'spring',
                  stiffness: 140,
                  damping: 20,
                  delay: Math.min(idx * 0.04, 0.2),
                }}
                whileHover={{ y: -6, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                className="group text-left rounded-2xl overflow-hidden bg-[#F3EEE2] border border-[#E6DFCE] shadow-sm hover:shadow-lg transition-shadow cursor-pointer focus-visible:outline-2 focus-visible:outline-[#74B816]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#14291E]">
                  <img
                    src={item.type === 'video' ? item.poster || item.src : item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                  />
                  {item.type === 'video' && (
                    <div className="absolute inset-0 bg-[#0E1F16]/35 flex items-center justify-center group-hover:bg-[#0E1F16]/20 transition-colors">
                      <motion.span
                        whileHover={{ scale: 1.12 }}
                        className="w-14 h-14 rounded-full bg-[#74B816] text-[#0E1F16] flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110"
                      >
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </motion.span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className="text-xs font-medium text-[#29523D] mb-1">{item.category}</p>
                  <p className="font-serif text-lg font-semibold text-[#14291E] line-clamp-1">
                    {item.title}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] bg-[#0E1F16]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="relative w-full max-w-4xl bg-[#14291E] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 text-white">
                <div className="min-w-0">
                  <p className="text-xs text-[#A9E34B] truncate">{lightboxItem.category}</p>
                  <h4 className="font-serif text-lg font-semibold truncate">
                    {lightboxItem.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close lightbox"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative bg-black flex items-center justify-center max-h-[75vh]">
                {lightboxItem.type === 'video' ? (
                  <video
                    key={lightboxItem.src}
                    src={lightboxItem.src}
                    poster={lightboxItem.poster}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[72vh] w-full object-contain"
                  />
                ) : (
                  <motion.img
                    key={lightboxItem.src}
                    initial={{ opacity: 0.4, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    src={lightboxItem.src}
                    alt={lightboxItem.alt}
                    referrerPolicy="no-referrer"
                    className="max-h-[72vh] w-full object-contain"
                  />
                )}

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => navigateLightbox(-1)}
                      aria-label="Previous item"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0E1F16]/80 hover:bg-[#74B816] hover:text-[#0E1F16] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateLightbox(1)}
                      aria-label="Next item"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0E1F16]/80 hover:bg-[#74B816] hover:text-[#0E1F16] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
