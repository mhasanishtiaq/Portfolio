import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiCode } from 'react-icons/hi';
import { skills, marqueeSkills } from '../../utils/data';
import { staggerContainer, cardVariants, viewportConfig } from '../../utils/animations';

const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools', 'Design'];

const TIERS = {
  proficient: { label: 'Proficient', dots: 3 },
  comfortable: { label: 'Comfortable', dots: 2 },
  learning: { label: 'Learning', dots: 1 },
};

const SkillCard = ({ skill }) => {
  const tier = TIERS[skill.tier];

  return (
    <motion.div
      variants={cardVariants}
      className="group relative glass border border-white/[0.07] rounded-2xl p-5 flex flex-col items-center gap-3 cursor-default
        hover:border-white/[0.15] hover:bg-white/[0.06]
        transition-all duration-300"
      whileHover={{ y: -4, scale: 1.02 }}
    >
      {/* Glow behind icon */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"
        style={{ background: `radial-gradient(80px at 50% 0%, ${skill.color}30, transparent)` }}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/[0.04] border border-white/[0.07] group-hover:border-white/15 transition-colors duration-300"
        style={{ boxShadow: `0 0 20px ${skill.color}20` }}
      >
        <skill.icon style={{ color: skill.color }} className="text-2xl" />
      </div>

      {/* Name */}
      <span className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors duration-200">
        {skill.name}
      </span>

      {/* Tier dots */}
      <div className="flex items-center gap-1" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-1.5 h-1.5 rounded-full"
            style={{
              background: i < tier.dots ? skill.color : 'rgba(255,255,255,0.1)',
            }}
          />
        ))}
      </div>

      {/* Tier label */}
      <span className="text-[10px] text-gray-600 font-medium">{tier.label}</span>
    </motion.div>
  );
};

const MarqueeBand = ({ reverse = false }) => {
  const items = [...marqueeSkills, ...marqueeSkills];
  return (
    <div className="relative overflow-hidden py-3">
      {/* Edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#050510] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#050510] to-transparent z-10 pointer-events-none" />

      <div
        className={`flex gap-6 w-max ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
      >
        {items.map(({ name, icon: Icon, color }, i) => (
          <div
            key={`${name}-${i}`}
            className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl glass border border-white/[0.07] select-none shrink-0 hover:border-white/15 transition-colors duration-200"
          >
            <Icon style={{ color }} className="text-lg" />
            <span className="text-sm font-medium text-gray-400">{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/5 blur-[120px] pointer-events-none" />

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
            <HiCode className="text-indigo-400" />
            Skills &amp; Expertise
          </span>
          <h2 className="section-title text-white mb-4">
            My Technical{' '}
            <span className="text-gradient">Arsenal</span>
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            Tools and technologies I use to build modern, high-performance applications.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_0_16px_rgba(59,130,246,0.25)]'
                  : 'glass border border-white/[0.07] text-gray-400 hover:text-white hover:border-white/15'
              }`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          key={activeCategory}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {filtered.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </motion.div>

        {/* Marquee Section */}
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportConfig}
          transition={{ duration: 0.6 }}
        >
          <MarqueeBand />
          <MarqueeBand reverse />
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
