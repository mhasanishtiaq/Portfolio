import { useRef, useEffect, useCallback } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import {
  FaGithub, FaLinkedin, FaEnvelope,
  FaReact, FaNodeJs,
} from 'react-icons/fa';
import { SiFirebase } from 'react-icons/si';
import { FiArrowRight, FiDownload } from 'react-icons/fi';

const Hero = () => {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotlightX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const spotlightY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  /* ── Particle canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const buildParticles = () => {
      particles = Array.from({ length: 70 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        a: Math.random() * 0.4 + 0.05,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139,92,246,${p.a})`;
        ctx.fill();

        particles.forEach((q) => {
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < 110) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(99,102,241,${0.08 * (1 - d / 110)})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        });
      });
      raf = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', () => { resize(); buildParticles(); });
    resize();
    buildParticles();
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  /* ── Mouse spotlight ── */
  const handleMouseMove = useCallback((e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  }, [mouseX, mouseY]);

  const socials = [
    { icon: FaGithub, href: 'https://github.com/mhasanishtiaq', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://www.linkedin.com/in/dev-mhasan', label: 'LinkedIn' },
    { icon: FaEnvelope, href: 'mailto:hasan.ish2005@gmail.com', label: 'Email' },
  ];

  const floatingIcons = [
    { icon: FaReact, color: '#61DAFB', top: '12%', right: '8%', delay: 0 },
    { icon: SiFirebase, color: '#FFCA28', top: '65%', right: '4%', delay: 1.5 },
    { icon: FaNodeJs, color: '#339933', top: '40%', right: '12%', delay: 0.8 },
  ];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden grid-bg"
      onMouseMove={handleMouseMove}
    >
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Mouse spotlight */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: useTransform(
            [spotlightX, spotlightY],
            ([x, y]) =>
              `radial-gradient(700px at ${x}px ${y}px, rgba(99,102,241,0.1), transparent 70%)`
          ),
        }}
      />

      {/* Ambient blobs */}
      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-indigo-700/8 rounded-full blur-[130px] animate-blob pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[450px] h-[450px] bg-blue-700/8 rounded-full blur-[130px] animate-blob pointer-events-none" style={{ animationDelay: '3s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-800/4 rounded-full blur-[150px] pointer-events-none" />

      {/* Floating tech icons */}
      {floatingIcons.map(({ icon: Icon, color, top, right, delay }) => (
        <motion.div
          key={color}
          className="absolute hidden lg:flex items-center justify-center w-12 h-12 rounded-xl glass border border-white/10 shadow-lg"
          style={{ top, right }}
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 4, repeat: Infinity, delay, ease: 'easeInOut' }}
        >
          <Icon style={{ color }} className="text-2xl" />
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Text */}
          <div className="space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold glass border border-white/10 text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available for Internship & Freelance
              </span>
            </motion.div>

            {/* Greeting + Name */}
            <div className="space-y-3">
              <motion.p
                className="text-gray-400 font-medium text-lg tracking-wide"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Hello, I&apos;m
              </motion.p>

              <div className="overflow-hidden">
                <motion.h1
                  className="font-display font-black text-5xl sm:text-6xl lg:text-7xl xl:text-[80px] leading-none text-white"
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  Muhammad
                </motion.h1>
              </div>

              <div className="overflow-hidden">
                <motion.h1
                  className="font-display font-black text-5xl sm:text-6xl lg:text-7xl xl:text-[80px] leading-none text-gradient"
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.45, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  Hasan
                </motion.h1>
              </div>
            </div>

            {/* Typing role */}
            <motion.div
              className="flex items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <span className="w-8 h-[2px] bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full" />
              <TypeAnimation
                sequence={[
                  'Full Stack Developer', 2200,
                  'React Developer', 2000,
                  'SaaS Builder', 2000,
                  'Software Engineering Student', 2200,
                  'UI/UX Enthusiast', 2000,
                ]}
                speed={55}
                deletionSpeed={70}
                repeat={Infinity}
                wrapper="span"
                className="text-xl sm:text-2xl font-semibold text-gradient"
              />
            </motion.div>

            {/* Tagline */}
            <motion.p
              className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              Crafting premium digital experiences with React, Firebase & modern web technologies.
              Turning complex ideas into elegant, high-performance applications.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              <motion.a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="btn-primary group text-sm"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                View Projects
                <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
              </motion.a>

              <motion.a
                href="/resume.pdf"
                download
                className="btn-secondary group text-sm"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <FiDownload className="text-blue-400 group-hover:text-blue-300 transition-colors" />
                Resume
              </motion.a>

              <motion.a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="text-sm font-medium text-gray-400 hover:text-white transition-colors underline underline-offset-4 decoration-violet-500/40 hover:decoration-violet-500"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Contact Me
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex items-center gap-4 pt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0 }}
            >
              <span className="text-xs text-gray-600 uppercase tracking-widest font-medium">Connect</span>
              <div className="flex items-center gap-2">
                {socials.map(({ icon: Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-xl glass border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 hover:bg-white/[0.05] transition-all duration-300"
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon className="text-base" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — Profile Visual */}
          <motion.div
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute inset-[-20px] rounded-full bg-gradient-to-r from-indigo-600/15 via-blue-600/10 to-violet-600/15 blur-2xl" />

              {/* Rotating gradient border */}
              <div className="absolute inset-[-3px] rounded-full p-[3px] overflow-hidden">
                <div
                  className="absolute inset-[-100%] animate-spin-slow"
                  style={{
                    background: 'conic-gradient(from 0deg, transparent 0deg, #4f46e5 60deg, transparent 120deg, #3b82f6 200deg, transparent 260deg, #6366f1 320deg, transparent 360deg)',
                  }}
                />
              </div>

              {/* Profile circle */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-[2px] border-white/[0.08] bg-gradient-to-br from-[#18181b] via-[#111113] to-[#09090b] flex items-center justify-center shadow-[0_0_60px_rgba(79,70,229,0.18)]">
                {/* Inner gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/8 via-transparent to-blue-500/8" />

                {/* Grid overlay */}
                <div className="absolute inset-0 grid-bg opacity-20" />

                {/* Monogram */}
                <div className="relative z-10 text-center">
                  <motion.div
                    className="font-display font-black text-7xl sm:text-8xl text-gradient leading-none"
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    MH
                  </motion.div>
                  <p className="text-gray-600 text-xs mt-2 tracking-widest uppercase font-medium">
                    Developer
                  </p>
                </div>

                {/* Floating inner orbs */}
                <div className="absolute top-6 right-8 w-8 h-8 rounded-full bg-indigo-500/15 blur-xl animate-float" />
                <div className="absolute bottom-8 left-6 w-6 h-6 rounded-full bg-blue-500/15 blur-lg animate-float-delayed" />
              </div>

              {/* Orbiting icon cards */}
              {[
                { icon: FaReact, color: '#61DAFB', label: 'React', angle: -30, distance: 135 },
                { icon: SiFirebase, color: '#FFCA28', label: 'Firebase', angle: 100, distance: 125 },
                { icon: FaNodeJs, color: '#339933', label: 'Node.js', angle: 210, distance: 130 },
              ].map(({ icon: Icon, color, label, angle, distance }) => {
                const rad = (angle * Math.PI) / 180;
                const x = Math.cos(rad) * distance;
                const y = Math.sin(rad) * distance;
                return (
                  <motion.div
                    key={label}
                    className="absolute flex flex-col items-center gap-1 pointer-events-none"
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                    }}
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      duration: 3 + Math.random(),
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: Math.random() * 2,
                    }}
                  >
                    <div className="w-10 h-10 rounded-xl glass border border-white/15 flex items-center justify-center shadow-lg">
                      <Icon style={{ color }} className="text-xl" />
                    </div>
                    <span className="text-[9px] text-gray-500 font-medium">{label}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-xs text-gray-600 uppercase tracking-widest">Scroll</span>
          <motion.div
            className="w-[1.5px] h-10 bg-gradient-to-b from-indigo-500/50 to-transparent rounded-full"
            animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
