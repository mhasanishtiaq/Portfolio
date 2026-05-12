import { motion } from 'framer-motion';
import { HiOutlineAcademicCap } from 'react-icons/hi';
import { experience } from '../../utils/data';
import { fadeInLeft, fadeInRight, viewportConfig } from '../../utils/animations';

const TimelineItem = ({ item, index }) => {
  const isLeft = index % 2 === 0;

  return (
    <div className="relative flex items-start justify-center gap-0">
      {/* Left content */}
      <motion.div
        className={`w-[calc(50%-32px)] ${isLeft ? 'flex justify-end pr-6' : 'pr-6 invisible'}`}
        variants={isLeft ? fadeInLeft : {}}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
      >
        {isLeft && (
          <div className="max-w-sm w-full glass border border-white/[0.07] rounded-2xl p-5 hover:border-white/15 transition-all duration-300 group relative overflow-hidden">
            <div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: `radial-gradient(150px at 100% 0%, ${item.color}15, transparent)` }}
            />
            <ItemContent item={item} />
          </div>
        )}
      </motion.div>

      {/* Center spine + node */}
      <div className="relative flex flex-col items-center z-10 shrink-0">
        <motion.div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl border-2 glass shadow-lg"
          style={{
            borderColor: `${item.color}50`,
            boxShadow: `0 0 25px ${item.color}25`,
          }}
          initial={{ scale: 0, rotate: -20 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={viewportConfig}
          transition={{ type: 'spring', stiffness: 250, damping: 20 }}
          whileHover={{ scale: 1.1 }}
        >
          {item.icon}
        </motion.div>

        {/* Year badge */}
        <motion.div
          className="mt-2 px-3 py-1 rounded-full text-xs font-bold text-white border"
          style={{
            background: `${item.color}20`,
            borderColor: `${item.color}40`,
            color: item.color,
          }}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ delay: 0.2 }}
        >
          {item.year}
        </motion.div>
      </div>

      {/* Right content */}
      <motion.div
        className={`w-[calc(50%-32px)] ${!isLeft ? 'flex justify-start pl-6' : 'pl-6 invisible'}`}
        variants={!isLeft ? fadeInRight : {}}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
      >
        {!isLeft && (
          <div className="max-w-sm w-full glass border border-white/[0.07] rounded-2xl p-5 hover:border-white/15 transition-all duration-300 group relative overflow-hidden">
            <div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: `radial-gradient(150px at 0% 0%, ${item.color}15, transparent)` }}
            />
            <ItemContent item={item} />
          </div>
        )}
      </motion.div>
    </div>
  );
};

const ItemContent = ({ item }) => (
  <div className="relative z-10 space-y-3">
    <div>
      <h3 className="font-display font-bold text-lg text-white leading-tight">{item.title}</h3>
      <p className="text-sm font-medium" style={{ color: item.color }}>{item.subtitle}</p>
    </div>
    <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
    <div className="flex flex-wrap gap-1.5">
      {item.tech.map((t) => (
        <span
          key={t}
          className="text-[10px] px-2.5 py-0.5 rounded-md font-medium"
          style={{
            color: item.color,
            background: `${item.color}12`,
            border: `1px solid ${item.color}25`,
          }}
        >
          {t}
        </span>
      ))}
    </div>
  </div>
);

/* Mobile (stacked) version */
const MobileItem = ({ item }) => (
  <motion.div
    className="flex gap-4"
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={viewportConfig}
    transition={{ duration: 0.5 }}
  >
    {/* Icon + line */}
    <div className="flex flex-col items-center shrink-0">
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center text-xl glass border"
        style={{ borderColor: `${item.color}40`, boxShadow: `0 0 15px ${item.color}20` }}
      >
        {item.icon}
      </div>
      <div className="flex-1 w-[1.5px] mt-2 bg-gradient-to-b from-white/10 to-transparent rounded-full min-h-[40px]" />
    </div>

    {/* Content */}
    <div className="pb-8 flex-1 space-y-2">
      <div className="flex items-center gap-2">
        <span
          className="text-[10px] font-bold px-2 py-0.5 rounded-full"
          style={{ color: item.color, background: `${item.color}15`, border: `1px solid ${item.color}30` }}
        >
          {item.year}
        </span>
      </div>
      <h3 className="font-display font-bold text-base text-white">{item.title}</h3>
      <p className="text-xs font-medium" style={{ color: item.color }}>{item.subtitle}</p>
      <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
      <div className="flex flex-wrap gap-1.5">
        {item.tech.map((t) => (
          <span
            key={t}
            className="text-[10px] px-2 py-0.5 rounded-md font-medium"
            style={{ color: item.color, background: `${item.color}12`, border: `1px solid ${item.color}25` }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

const Experience = () => (
  <section id="experience" className="section-padding relative overflow-hidden">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-indigo-600/4 blur-[150px] pointer-events-none" />

    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportConfig}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold glass border border-white/[0.1] text-gray-400 mb-5">
          <HiOutlineAcademicCap className="text-indigo-400" />
          My Journey
        </span>
        <h2 className="section-title text-white mb-4">
          The Path{' '}
          <span className="text-gradient">I&apos;ve Walked</span>
        </h2>
        <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
          A timeline of milestones, learning breakthroughs, and real-world experiences that
          shaped me into the developer I am today.
        </p>
      </motion.div>

      {/* Desktop timeline */}
      <div className="relative hidden md:block">
        {/* Vertical spine */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-transparent via-white/10 to-transparent" />

        <div className="space-y-12">
          {experience.map((item, i) => (
            <TimelineItem key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>

      {/* Mobile timeline */}
      <div className="md:hidden pl-2">
        {experience.map((item) => (
          <MobileItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
