import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import { FiSend, FiCheck, FiAlertCircle } from 'react-icons/fi';
import { HiOutlineMail } from 'react-icons/hi';
import { fadeInLeft, fadeInRight, viewportConfig } from '../../utils/animations';

// ⚠️  Replace these with your actual EmailJS credentials from emailjs.com
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

const contactInfo = [
  {
    icon: FaEnvelope,
    label: 'Email',
    value: 'hasan.ish2005@gmail.com',
    href: 'mailto:hasan.ish2005@gmail.com',
    color: '#6366f1',
  },
  {
    icon: FaPhone,
    label: 'Phone',
    value: '+92 331 2743051',
    href: 'tel:+923312743051',
    color: '#10b981',
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    value: 'github.com/mhasanishtiaq',
    href: 'https://github.com/mhasanishtiaq',
    color: '#e2e8f0',
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/dev-mhasan',
    href: 'https://www.linkedin.com/in/dev-mhasan',
    color: '#0A66C2',
  },
  {
    icon: FaMapMarkerAlt,
    label: 'Location',
    value: 'Pakistan 🇵🇰',
    href: null,
    color: '#ec4899',
  },
];

const InputField = ({ label, name, type = 'text', required, placeholder, textarea }) => {
  const [focused, setFocused] = useState(false);

  const baseClass = `w-full bg-white/[0.04] border rounded-xl px-4 text-white placeholder-gray-600 text-sm
    focus:outline-none transition-all duration-300 resize-none
    ${focused ? 'border-violet-500/60 bg-white/[0.06] shadow-[0_0_20px_rgba(99,102,241,0.1)]' : 'border-white/[0.08] hover:border-white/15'}`;

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">
        {label} {required && <span className="text-violet-400">*</span>}
      </label>
      {textarea ? (
        <textarea
          name={name}
          required={required}
          placeholder={placeholder}
          rows={5}
          className={`${baseClass} py-3`}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      ) : (
        <input
          type={type}
          name={name}
          required={required}
          placeholder={placeholder}
          className={`${baseClass} py-3 h-12`}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      )}
    </div>
  );
};

const Contact = () => {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      formRef.current.reset();
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-violet-600/6 blur-[130px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[350px] h-[350px] bg-cyan-600/6 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold glass border border-white/[0.1] text-gray-400 mb-5">
            <HiOutlineMail className="text-indigo-400" />
            Get In Touch
          </span>
          <h2 className="section-title text-white mb-4">
            Let&apos;s{' '}
            <span className="text-gradient">Work Together</span>
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            Have a project, an opportunity, or just want to say hi? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left — Contact Info */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            {/* Availability badge */}
            <div className="glass border border-emerald-500/25 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Available Now</p>
                <p className="text-xs text-gray-500 mt-0.5">Open for internship &amp; freelance work</p>
              </div>
            </div>

            {/* Contact details */}
            <div className="space-y-3">
              {contactInfo.map(({ icon: Icon, label, value, href, color }) => (
                <motion.div
                  key={label}
                  className="glass border border-white/[0.07] rounded-xl p-4 flex items-center gap-4 group hover:border-white/15 transition-all duration-300"
                  whileHover={{ x: 4 }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
                    style={{ background: `${color}15`, borderColor: `${color}30` }}
                  >
                    <Icon style={{ color }} className="text-base" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider mb-0.5">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-gray-300 hover:text-white transition-colors truncate block"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm text-gray-300 truncate">{value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick message */}
            <div className="glass border border-white/[0.07] rounded-2xl p-5">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">Response Time</p>
              <div className="space-y-2">
                {[
                  { channel: 'Email', time: 'Within 24 hours', dot: 'bg-emerald-400' },
                  { channel: 'LinkedIn', time: 'Within 12 hours', dot: 'bg-blue-400' },
                ].map(({ channel, time, dot }) => (
                  <div key={channel} className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">{channel}</span>
                    <span className="flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
                      <span className="text-gray-500 text-xs">{time}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            className="lg:col-span-3"
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <div className="glass border border-white/[0.08] rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-violet-500/5 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10">
                <h3 className="font-display font-bold text-xl text-white mb-6">Send a Message</h3>

                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <InputField label="Your Name" name="from_name" required placeholder="John Doe" />
                    <InputField label="Email Address" name="from_email" type="email" required placeholder="john@example.com" />
                  </div>

                  <InputField label="Subject" name="subject" required placeholder="Project Collaboration / Internship Inquiry..." />

                  <InputField label="Message" name="message" required placeholder="Hi Hasan, I'd like to discuss..." textarea />

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    className={`w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                      status === 'success'
                        ? 'bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]'
                        : status === 'error'
                        ? 'bg-red-500/80 text-white'
                        : 'btn-primary'
                    } disabled:opacity-60 disabled:cursor-not-allowed`}
                    whileHover={status === 'idle' ? { scale: 1.02 } : {}}
                    whileTap={status === 'idle' ? { scale: 0.98 } : {}}
                  >
                    {status === 'sending' && (
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                    )}
                    {status === 'success' && <FiCheck className="text-lg" />}
                    {status === 'error' && <FiAlertCircle className="text-lg" />}
                    {status === 'idle' && <FiSend className="text-base" />}

                    {status === 'sending' && 'Sending…'}
                    {status === 'success' && 'Message Sent!'}
                    {status === 'error' && 'Failed — Try Again'}
                    {status === 'idle' && 'Send Message'}
                  </motion.button>

                  {/* Status messages */}
                  {status === 'success' && (
                    <motion.p
                      className="text-center text-sm text-emerald-400"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      Thanks! I&apos;ll get back to you within 24 hours. ✨
                    </motion.p>
                  )}
                  {status === 'error' && (
                    <motion.p
                      className="text-center text-sm text-red-400"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      Something went wrong. Please email me directly.
                    </motion.p>
                  )}
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
