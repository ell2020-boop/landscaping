import { useState, FormEvent } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Send,
  Leaf,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESS_INFO, SERVICES } from '../data/siteData';

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export default function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSmsUrl, setSubmittedSmsUrl] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!service.trim()) {
      next.service = 'Please choose a service.';
    }
    if (!message.trim() || message.trim().length < 8) {
      next.message = 'Please share a quick note about your yard or project.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const smsBody = `Hi Darian, this is ${name.trim()} (${phone.trim()}). I'd like a quote for ${service}: ${message.trim()}`;
    const smsUrl = `${BUSINESS_INFO.smsHref}?body=${encodeURIComponent(smsBody)}`;
    setSubmittedSmsUrl(smsUrl);

    const anchor = document.createElement('a');
    anchor.href = smsUrl;
    anchor.click();
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#F3EEE2] text-[#1E2420]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#29523D] mb-3">
                <Leaf className="w-4 h-4 text-[#74B816]" />
                <span>Get in Touch</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold uppercase tracking-wide text-[#14291E] leading-[1.12] mb-4">
                Ready for Reliable Yard Care in the{' '}
                <span className="text-[#29523D]">CSRA?</span>
              </h2>
              <p className="text-base text-[#3D4741] leading-relaxed">
                Call or text me directly, or send a message on Facebook.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <motion.a
                href={BUSINESS_INFO.phoneHref}
                whileHover={{ x: 5, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-[#FAF7F0] border border-[#E6DFCE] hover:border-[#74B816] shadow-sm transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#14291E] text-[#8AD424] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#637068]">Call or Text Me Directly</p>
                  <p className="font-serif text-xl font-semibold text-[#14291E] tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </p>
                </div>
              </motion.a>

              <motion.a
                href={BUSINESS_INFO.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 5, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-[#FAF7F0] border border-[#E6DFCE] hover:border-[#74B816] shadow-sm transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#14291E] text-[#8AD424] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#637068]">Facebook Messenger</p>
                  <p className="font-semibold text-[#14291E]">Message Me on Facebook</p>
                </div>
              </motion.a>

              <div className="p-5 rounded-xl bg-[#FAF7F0] border border-[#E6DFCE] text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#74B816] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#14291E]">Service Area</p>
                    <p className="text-[#3D4741]">{BUSINESS_INFO.serviceArea}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated SMS Quote Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 p-6 sm:p-9 rounded-2xl bg-[#FAF7F0] border border-[#E6DFCE] shadow-sm"
          >
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#14291E] mb-2">
              Send Me a Quick Quote Text
            </h3>
            <p className="text-sm text-[#637068] mb-6">
              Fill this out and I’ll get back to you—or submit below to open a pre-filled text
              message straight to {BUSINESS_INFO.phoneDisplay}.
            </p>

            <AnimatePresence>
              {submittedSmsUrl && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  role="status"
                  className="mb-6 p-4 rounded-xl bg-[#74B816]/15 border border-[#74B816]/50 text-[#14291E] space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#29523D] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Your quote message is ready!</p>
                      <p className="text-sm text-[#3D4741]">
                        If your messaging app didn’t open automatically, tap the button below to
                        send your text to me at {BUSINESS_INFO.phoneDisplay}.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={submittedSmsUrl}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#14291E] text-white text-sm font-semibold hover:bg-[#1E3D2D] transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      <span>Open Text to {BUSINESS_INFO.phoneDisplay}</span>
                    </a>
                    <a
                      href={BUSINESS_INFO.messengerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#14291E]/25 text-[#14291E] text-sm font-semibold hover:bg-[#F3EEE2] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Or Message on Facebook</span>
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-sm font-medium text-[#14291E] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="First & last name"
                    aria-invalid={!!errors.name}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-[#1E2420] placeholder:text-[#637068]/60 transition-shadow focus:outline-none focus:ring-2 focus:ring-[#74B816] ${
                      errors.name ? 'border-red-600' : 'border-[#E6DFCE]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-700 inline-flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-sm font-medium text-[#14291E] mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="(706) 555-0123"
                    aria-invalid={!!errors.phone}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-[#1E2420] placeholder:text-[#637068]/60 transition-shadow focus:outline-none focus:ring-2 focus:ring-[#74B816] ${
                      errors.phone ? 'border-red-600' : 'border-[#E6DFCE]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-red-700 inline-flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-service"
                  className="block text-sm font-medium text-[#14291E] mb-1.5"
                >
                  Service Needed
                </label>
                <select
                  id="quote-service"
                  value={service}
                  onChange={(e) => {
                    setService(e.target.value);
                    if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6DFCE] text-[#1E2420] focus:outline-none focus:ring-2 focus:ring-[#74B816]"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="General Landscaping Inquiry">General Landscaping Inquiry</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="quote-message"
                  className="block text-sm font-medium text-[#14291E] mb-1.5"
                >
                  Tell Me About Your Yard
                </label>
                <textarea
                  id="quote-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Describe your yard, trees, hedges, or cleanup needs in the CSRA..."
                  aria-invalid={!!errors.message}
                  className={`w-full px-4 py-3 rounded-xl bg-white border text-[#1E2420] placeholder:text-[#637068]/60 transition-shadow focus:outline-none focus:ring-2 focus:ring-[#74B816] resize-y ${
                    errors.message ? 'border-red-600' : 'border-[#E6DFCE]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-700 inline-flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.message}
                  </p>
                )}
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#14291E] text-[#FAF7F0] font-semibold text-base hover:bg-[#1E3D2D] shadow-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#74B816]"
              >
                <Send className="w-4 h-4 text-[#8AD424]" />
                <span>Send Quote via Text</span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
