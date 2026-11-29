import { useRef } from 'react';
import { Leaf, MapPin } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { BUSINESS_INFO } from '../data/siteData';

export default function About() {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <section id="about" className="py-20 sm:py-28 bg-[#FAF7F0] text-[#1E2420] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Authentic Property Photo with Scroll Parallax */}
          <motion.div
            ref={imageWrapRef}
            initial={{ opacity: 0, x: -32, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-md bg-[#14291E] min-h-[340px] lg:min-h-[480px]"
          >
            <motion.img
              style={{ y: imageY, scale: 1.08 }}
              src="/media/photos/pergola-lawn-view.jpg"
              alt="Vine-covered wooden pergola and well-kept green lawn cared for in the CSRA"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F16]/80 via-transparent to-transparent pointer-events-none" />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="absolute bottom-5 left-5 right-5 text-white"
            >
              <p className="text-xs font-medium text-[#A9E34B] mb-1">
                {BUSINESS_INFO.name}
              </p>
              <p className="font-serif text-xl font-semibold tracking-wide leading-snug">
                {BUSINESS_INFO.bioTagline}
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column: Darian Speaking Directly */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#29523D] mb-3"
            >
              <motion.span
                animate={{ rotate: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Leaf className="w-4 h-4 text-[#74B816]" />
              </motion.span>
              <span>About Me</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold uppercase tracking-wide text-[#14291E] leading-[1.12] mb-6"
            >
              It’s Not Just Another Yard to Me.{' '}
              <span className="text-[#29523D]">It’s Somebody’s Home.</span>
            </motion.h2>

            <div className="space-y-4 text-base sm:text-[17px] text-[#3D4741] leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.14 }}
              >
                Every yard matters because every customer matters. That is how I approach every
                property I work on at {BUSINESS_INFO.name}.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.99 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.2 }}
                className="p-5 sm:p-6 rounded-xl bg-[#F3EEE2] border border-[#E6DFCE] text-[#1E2420] leading-relaxed"
              >
                I’m not out here trying to rush through 20 yards just to get to the next one. When
                I take on a property, I want to give it the attention it deserves. I take my time,
                pay attention to the details, and do the best job I can within the time I have. I’d
                rather have a customer feel like I took pride in their yard than feel like I was
                just trying to get it done and get gone. At the end of the day, it’s not just
                another yard to me. It’s somebody’s home, and I respect that.
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.26 }}
              >
                Whether you need careful tree pruning, fresh planting, or help reclaiming a yard
                that previous lawn crews kept passing on, I show up ready to work—putting{' '}
                <span className="font-semibold text-[#14291E]">God 1st</span>, caring for my
                family, and doing honest work because I love what I do.
              </motion.p>
            </div>

            {/* Clean Service Area Line */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-8 pt-6 border-t border-[#E6DFCE] text-sm"
            >
              <p className="font-semibold text-[#14291E] inline-flex items-center gap-1.5 mb-1">
                <MapPin className="w-4 h-4 text-[#74B816]" />
                Service Area
              </p>
              <p className="text-[#3D4741]">
                We serve homeowners across the {BUSINESS_INFO.serviceArea}.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
