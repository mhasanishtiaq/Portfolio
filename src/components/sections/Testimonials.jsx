import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { HiOutlineChatAlt2 } from 'react-icons/hi';
import { testimonials } from '../../utils/data';
import { viewportConfig } from '../../utils/animations';

const TestimonialCard = ({ item }) => (
  <div className="relative glass border border-white/[0.08] rounded-2xl p-8 overflow-hidden h-full flex flex-col">
    {/* Background gradient */}
    <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-40 rounded-2xl`} />

    <div className="relative z-10 flex flex-col h-full">
      {/* Quote icon */}
      <FaQuoteLeft className="text-2xl text-violet-400/50 mb-5" />

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: item.rating }).map((_, i) => (
          <FaStar key={i} className="text-yellow-400 text-sm" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-gray-300 text-base leading-relaxed flex-1 italic">&ldquo;{item.content}&rdquo;</p>

      {/* Author */}
      <div className="flex items-center gap-4 mt-6 pt-5 border-t border-white/[0.06]">
        {/* Avatar */}
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold border border-white/15 bg-gradient-to-br ${item.gradient}`}
        >
          {item.avatar}
        </div>
        <div>
          <p className="font-semibold text-white text-sm">{item.name}</p>
          <p className="text-gray-500 text-xs">{item.role}</p>
          <p className="text-gray-600 text-xs">{item.company}</p>
        </div>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const count = testimonials.length;

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % count);
  }, [count]);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + count) % count);
  }, [count]);

  // Auto-advance
  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next, paused]);

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0, scale: 0.95 }),
    center: { x: 0, opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
    exit: (dir) => ({
      x: dir > 0 ? '-100%' : '100%',
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.4, ease: [0.36, 0, 0.66, -0.3] },
    }),
  };

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-violet-600/5 blur-[120px] pointer-events-none" />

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
            <HiOutlineChatAlt2 className="text-indigo-400" />
            Testimonials
          </span>
          <h2 className="section-title text-white mb-4">
            What People{' '}
            <span className="text-gradient">Say About Me</span>
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            Words from mentors, peers, and collaborators who have worked with me directly.
          </p>
        </motion.div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Main card */}
          <div className="overflow-hidden mx-auto max-w-2xl relative" style={{ minHeight: 340 }}>
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full"
              >
                <TestimonialCard item={testimonials[current]} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              onClick={prev}
              className="w-11 h-11 rounded-xl glass border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-all duration-200"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Previous testimonial"
            >
              <FaChevronLeft className="text-sm" />
            </motion.button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className="rounded-full transition-all duration-300"
                  animate={{
                    width: i === current ? 24 : 6,
                    height: 6,
                    background: i === current
                      ? 'linear-gradient(90deg, #8b5cf6, #6366f1)'
                      : 'rgba(255,255,255,0.15)',
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <motion.button
              onClick={next}
              className="w-11 h-11 rounded-xl glass border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-all duration-200"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Next testimonial"
            >
              <FaChevronRight className="text-sm" />
            </motion.button>
          </div>
        </div>

        {/* Mini preview cards */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {testimonials.map((t, i) => (
            <motion.button
              key={t.id}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              className={`glass border rounded-xl p-3 text-left transition-all duration-200 ${
                i === current ? 'border-violet-500/40 bg-violet-500/10' : 'border-white/[0.07] hover:border-white/15'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <p className="text-xs font-semibold text-white truncate">{t.name}</p>
              <p className="text-[10px] text-gray-500 truncate">{t.role}</p>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
