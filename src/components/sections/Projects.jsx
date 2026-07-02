import { useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { HiOutlineSparkles } from 'react-icons/hi';
import { MdOutlineRocketLaunch, MdPhoneIphone } from 'react-icons/md';
import { FiExternalLink } from 'react-icons/fi';
import { projects } from '../../utils/data';
import { staggerContainer, cardVariants, viewportConfig } from '../../utils/animations';

/* ── 3-D tilt wrapper ── */
const TiltCard = ({ children }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-6, 6]);
  const sRotateX = useSpring(rotateX, { stiffness: 200, damping: 20 });
  const sRotateY = useSpring(rotateY, { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) / r.width);
    y.set((e.clientY - r.top - r.height / 2) / r.height);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      className="perspective-1000 preserve-3d h-full"
      style={{ rotateX: sRotateX, rotateY: sRotateY }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  );
};

/* ── Screenshot preview section ── */
const ImagePreview = ({ project }) => {
  const [active, setActive] = useState(0);

  if (project.screenshots && project.screenshots.length > 0) {
    return (
      <div className="relative w-full h-52 overflow-hidden bg-[#0d0d0d] flex-shrink-0">
        {/* Main screenshot */}
        <motion.img
          key={active}
          src={project.screenshots[active]}
          alt={`${project.title} screenshot ${active + 1}`}
          className="w-full h-full object-cover object-top"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        />

        {/* Bottom fade to card */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-[#09090b]" />

        {/* Category badge */}
        <div className="absolute top-3 left-3 z-10">
          <span
            className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border backdrop-blur-sm"
            style={{
              color: project.accentColor,
              background: `${project.accentColor}18`,
              borderColor: `${project.accentColor}40`,
            }}
          >
            {project.category}
          </span>
        </div>

        {/* Screenshot count badge */}
        <div className="absolute top-3 right-3 z-10">
          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-black/50 text-white/70 backdrop-blur-sm border border-white/10">
            {active + 1} / {project.screenshots.length}
          </span>
        </div>

        {/* Thumbnail strip */}
        {project.screenshots.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {project.screenshots.map((src, i) => (
              <motion.button
                key={i}
                onClick={() => setActive(i)}
                className={`relative rounded overflow-hidden border transition-all duration-200 ${
                  i === active
                    ? 'border-white/60 shadow-[0_0_8px_rgba(255,255,255,0.3)]'
                    : 'border-white/15 opacity-60 hover:opacity-90'
                }`}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                style={{ width: 44, height: 30 }}
                aria-label={`Screenshot ${i + 1}`}
              >
                <img src={src} alt="" className="w-full h-full object-cover object-top" />
              </motion.button>
            ))}
          </div>
        )}
      </div>
    );
  }

  /* No screenshots — gradient placeholder */
  return (
    <div className={`relative w-full h-52 overflow-hidden flex-shrink-0 bg-gradient-to-br ${project.gradient}`}>
      {/* Animated grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-20" />

      {/* Category badge */}
      <div className="absolute top-3 left-3 z-10">
        <span
          className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border backdrop-blur-sm flex items-center gap-1.5"
          style={{
            color: project.accentColor,
            background: `${project.accentColor}18`,
            borderColor: `${project.accentColor}40`,
          }}
        >
          {project.isMobile && <MdPhoneIphone className="text-xs" />}
          {project.category}
        </span>
      </div>

      {/* Center icon */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ y: [-6, 6, -6], scale: [1, 1.04, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-3"
        >
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl glass border border-white/15"
            style={{ boxShadow: `0 0 40px ${project.accentColor}30` }}
          >
            {project.icon}
          </div>
          <span
            className="text-xs font-semibold tracking-widest uppercase opacity-60"
            style={{ color: project.accentColor }}
          >
            {project.isMobile ? 'Mobile App' : 'Web App'}
          </span>
        </motion.div>
      </div>

      {/* Ambient glow blobs */}
      <div
        className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-30"
        style={{ background: project.accentColor }}
      />
      <div
        className="absolute bottom-0 left-0 w-24 h-24 rounded-full blur-2xl opacity-20"
        style={{ background: project.accentColor }}
      />

      {/* Bottom fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#09090b]" />
    </div>
  );
};

/* ── Full project card ── */
const ProjectCard = ({ project, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      variants={cardVariants}
      className="group h-full"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <TiltCard>
        <div
          className="relative h-full glass rounded-2xl overflow-hidden border border-white/[0.07] flex flex-col transition-all duration-500"
          style={{
            borderColor: hovered ? `${project.accentColor}30` : undefined,
            boxShadow: hovered
              ? `0 0 50px ${project.accentColor}18, 0 20px 60px rgba(0,0,0,0.5)`
              : '0 4px 30px rgba(0,0,0,0.4)',
          }}
        >
          {/* Screenshot / placeholder */}
          <ImagePreview project={project} />

          {/* Card body */}
          <div className="flex flex-col flex-1 p-6 space-y-4 relative">
            {/* Number watermark */}
            <span className="absolute top-3 right-5 font-display font-black text-5xl text-white/[0.03] select-none pointer-events-none">
              0{index + 1}
            </span>

            {/* Title */}
            <h3
              className="font-display font-bold text-xl text-white leading-tight transition-all duration-300"
              style={{ color: hovered ? project.accentColor : undefined }}
            >
              {project.title}
            </h3>

            {/* Description */}
            <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 flex-1">
              {project.description}
            </p>

            {/* Key features */}
            <div>
              <p className="text-[10px] font-semibold text-gray-600 uppercase tracking-widest mb-2">
                Key Features
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.features.map((f) => (
                  <span
                    key={f}
                    className="text-[10px] px-2 py-0.5 rounded-md font-medium"
                    style={{
                      color: project.accentColor,
                      background: `${project.accentColor}10`,
                      border: `1px solid ${project.accentColor}22`,
                    }}
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-[10px] px-2.5 py-1 rounded-lg glass border border-white/[0.07] text-gray-400 font-medium"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            {project.isMobile ? (
              project.github && (
                <div className="flex items-center gap-3 pt-1">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200"
                    style={{
                      background: `linear-gradient(135deg, ${project.accentColor}CC, ${project.accentColor}88)`,
                      boxShadow: `0 0 20px ${project.accentColor}22`,
                    }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <FiExternalLink />
                    View Repo
                  </motion.a>
                </div>
              )
            ) : (
              (project.github || (project.live && project.live !== '#')) && (
                <div className="flex items-center gap-3 pt-1">
                  {project.github && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold glass border border-white/[0.09] text-gray-300 hover:text-white hover:border-white/20 transition-all duration-200"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <FaGithub />
                      GitHub
                    </motion.a>
                  )}

                  {project.live && project.live !== '#' && (
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200"
                      style={{
                        background: `linear-gradient(135deg, ${project.accentColor}CC, ${project.accentColor}88)`,
                        boxShadow: `0 0 20px ${project.accentColor}22`,
                      }}
                      whileHover={{ scale: 1.03, boxShadow: `0 0 30px ${project.accentColor}40` }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <MdOutlineRocketLaunch />
                      Live Demo
                    </motion.a>
                  )}
                </div>
              )
            )}
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
};

const Projects = () => (
  <section id="projects" className="section-padding relative overflow-hidden">
    {/* Ambient */}
    <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-indigo-600/4 blur-[120px] pointer-events-none -translate-y-1/2" />
    <div className="absolute top-1/2 right-0 w-[350px] h-[350px] bg-blue-600/4 blur-[120px] pointer-events-none -translate-y-1/2" />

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
          <HiOutlineSparkles className="text-indigo-400" />
          Featured Projects
        </span>
        <h2 className="section-title text-white mb-4">
          What I&apos;ve{' '}
          <span className="text-gradient">Built</span>
        </h2>
        <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
          Real-world projects demonstrating full-stack capabilities, mobile development,
          and production-ready code with live previews.
        </p>
      </motion.div>

      {/* Projects grid — 3 columns on lg */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
      >
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </motion.div>

      {/* CTA */}
      <motion.div
        className="text-center mt-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportConfig}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <motion.a
          href="https://github.com/mhasanishtiaq"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary inline-flex"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <FaGithub className="text-base" />
          View All on GitHub
        </motion.a>
      </motion.div>
    </div>
  </section>
);

export default Projects;
