import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import { FaReact, FaNodeJs, FaGithub } from "react-icons/fa";
import { SiTailwindcss, SiSocketdotio } from "react-icons/si";
import { HiSparkles } from "react-icons/hi";
import { cardVariants, staggerContainer, viewportConfig } from "../../utils/animations";
import { stats } from "../../utils/data";

const StatCard = ({ value, suffix, label, delay }) => {
  const { ref, inView } = useInView({ triggerOnce: true });
  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      className="relative glass border border-white/[0.07] rounded-2xl p-5 text-center group overflow-hidden hover:border-amber-500/25 transition-all duration-300"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative z-10">
        <div className="font-display font-black text-3xl md:text-4xl tabular-nums mb-1" style={{ color: '#f59e0b' }}>
          {inView ? (
            <CountUp end={value} duration={2.5} delay={delay} suffix={suffix} />
          ) : (
            `0${suffix}`
          )}
        </div>
        <p className="text-gray-500 text-[11px] font-semibold uppercase tracking-widest">{label}</p>
      </div>
    </motion.div>
  );
};

const techStack = [
  { icon: FaReact, color: "#61DAFB", name: "React" },
  { icon: FaNodeJs, color: "#339933", name: "Node.js" },
  { icon: SiTailwindcss, color: "#06B6D4", name: "Tailwind" },
  { icon: SiSocketdotio, color: "#FFFFFF", name: "Socket.io" },
  { icon: FaGithub, color: "#e2e8f0", name: "GitHub" },
];

const exploring = ["Next.js", "TypeScript", "Docker", "PostgreSQL", "System Design"];

const About = () => {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Ambient glows — amber/orange palette unique to this section */}
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] bg-amber-600/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[380px] h-[380px] bg-orange-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-amber-500/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold glass border border-amber-500/20 text-amber-400/80 mb-5">
            <HiSparkles className="text-amber-400" />
            About Me
          </span>
          <h2 className="section-title text-white">
            The Developer{" "}
            <span
              className="font-display font-black"
              style={{
                background: "linear-gradient(135deg, #f59e0b 0%, #f97316 50%, #fb923c 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Behind the Code
            </span>
          </h2>
        </motion.div>

        {/* ── Bento Grid ── */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-12 gap-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {/* ─── CELL 1: Bio — spans 7 cols ─── */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-7 relative glass border border-white/[0.07] rounded-3xl p-7 overflow-hidden group hover:border-amber-500/20 transition-all duration-500"
          >
            {/* Top amber accent bar */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500/60 to-transparent" />
            {/* Glow blob inside card */}
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-amber-500/6 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-colors duration-500" />

            <div className="relative z-10">
              {/* Avatar + name row */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative shrink-0">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-display font-black text-lg text-white shadow-lg"
                    style={{ background: "linear-gradient(135deg, #d97706, #ea580c)" }}>
                    MH
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-[#09090b] flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-base leading-tight">Muhammad Hasan</h3>
                  <p className="text-amber-400/80 text-xs font-medium mt-0.5">Software Engineering Student · Full Stack Developer</p>
                </div>
              </div>

              {/* Bio paragraphs */}
              <div className="space-y-4">
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  I&apos;m a{" "}
                  <span className="text-white font-semibold">Software Engineering student</span>{" "}
                  passionate about building modern web applications and real-world digital solutions. I enjoy working with React, Node.js, and Socket.io to create clean, fast, and user-friendly experiences.
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  I specialize in{" "}
                  <span className="font-medium" style={{ color: '#fbbf24' }}>full-stack React applications</span>
                  , real-time systems with Socket.io, and multi-tenant{" "}
                  <span className="font-medium" style={{ color: '#fb923c' }}>SaaS platforms</span>.
                  I&apos;m obsessed with clean code, modern UI/UX, and shipping products users love.
                </p>
              </div>

              {/* Highlight badges */}
              <div className="flex flex-wrap gap-2 mt-6">
                {[
                  { label: "Clean Code", color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
                  { label: "Modern UI/UX", color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/20" },
                  { label: "Fast Delivery", color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20" },
                ].map(({ label, color, bg }) => (
                  <span
                    key={label}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold ${color} ${bg}`}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ─── CELL 2: Stats grid — spans 5 cols ─── */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-5 flex flex-col gap-3"
          >
            <motion.div
              className="grid grid-cols-2 gap-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
            >
              {stats.map(({ value, suffix, label }, i) => (
                <StatCard key={label} value={value} suffix={suffix} label={label} delay={i * 0.15} />
              ))}
            </motion.div>
            <p className="text-gray-600 text-[11px] text-center">
              Selected work featured below — more on{' '}
              <a
                href="https://github.com/mhasanishtiaq"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-amber-500/30 hover:text-amber-400 transition-colors"
              >
                GitHub
              </a>
            </p>
          </motion.div>

          {/* ─── CELL 3: Tech Stack — spans 5 cols ─── */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-5 glass border border-white/[0.07] rounded-3xl p-6 hover:border-amber-500/20 transition-all duration-300 relative overflow-hidden group"
          >
            <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />
            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-5">Core Tech Stack</p>
            <div className="grid grid-cols-3 gap-3">
              {techStack.map(({ icon: Icon, color, name }) => (
                <motion.div
                  key={name}
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/15 hover:bg-white/[0.06] transition-all duration-200 group/icon cursor-default"
                  whileHover={{ y: -3, scale: 1.04 }}
                >
                  <Icon style={{ color }} className="text-xl" />
                  <span className="text-[10px] font-medium text-gray-500 group-hover/icon:text-gray-400 transition-colors">{name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ─── CELL 4: Currently Exploring — spans 4 cols ─── */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-4 relative rounded-3xl p-6 overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(245,158,11,0.06) 0%, rgba(249,115,22,0.06) 100%)",
              border: "1px solid rgba(245,158,11,0.15)",
            }}
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.25)" }}>
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                </div>
                <span className="text-sm font-semibold text-white">Currently Exploring</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {exploring.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-lg text-xs font-medium text-amber-300/80"
                    style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.15)" }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ─── CELL 5: 2025 Goal — spans 3 cols ─── */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-3 glass border border-white/[0.07] rounded-3xl p-6 relative overflow-hidden group hover:border-orange-500/25 transition-all duration-300 flex flex-col justify-between"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
              <div className="text-3xl mb-4">🎯</div>
              <h4 className="font-display font-bold text-white text-sm mb-2">2025 Goal</h4>
              <p className="text-gray-400 text-xs leading-relaxed">
                Land a full-stack or frontend internship, contribute to real products, and grow as a professional developer.
              </p>
            </div>
            <div className="relative z-10 mt-4 pt-4 border-t border-white/[0.06]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] text-gray-500 font-medium">Open to Work</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
