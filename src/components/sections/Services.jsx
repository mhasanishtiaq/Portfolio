import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { HiOutlineLightningBolt } from 'react-icons/hi';
import { services } from '../../utils/data';
import { staggerContainer, cardVariants, viewportConfig } from '../../utils/animations';

const ServiceCard = ({ service, index }) => (
  <motion.div
    variants={cardVariants}
    className="group relative glass border border-white/[0.07] rounded-2xl p-6 overflow-hidden cursor-default
      hover:border-white/[0.15] transition-all duration-400"
    whileHover={{ y: -5 }}
  >
    {/* Background gradient bloom */}
    <div
      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
      style={{ background: `radial-gradient(200px at 0% 0%, ${service.color}12, transparent)` }}
    />

    {/* Top accent line */}
    <div
      className="absolute top-0 left-6 right-6 h-[1.5px] opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-full"
      style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }}
    />

    <div className="relative z-10 space-y-4">
      {/* Icon */}
      <motion.div
        className="w-12 h-12 rounded-xl flex items-center justify-center border"
        style={{
          background: `${service.color}15`,
          borderColor: `${service.color}30`,
          boxShadow: `0 0 20px ${service.color}15`,
        }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <service.icon style={{ color: service.color }} className="text-xl" />
      </motion.div>

      {/* Title */}
      <h3 className="font-display font-bold text-lg text-white group-hover:text-gradient transition-all duration-300">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>

      {/* CTA */}
      <div
        className="flex items-center gap-1.5 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
        style={{ color: service.color }}
      >
        Learn more
        <FiArrowUpRight className="text-sm" />
      </div>
    </div>

    {/* Number watermark */}
    <span className="absolute bottom-4 right-5 font-display font-black text-5xl text-white/[0.03] select-none pointer-events-none">
      0{index + 1}
    </span>
  </motion.div>
);

const Services = () => (
  <section id="services" className="section-padding relative overflow-hidden">
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-violet-600/5 blur-[120px] pointer-events-none" />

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
          <HiOutlineLightningBolt className="text-indigo-400" />
          What I Offer
        </span>
        <h2 className="section-title text-white mb-4">
          Services &amp;{' '}
          <span className="text-gradient">Capabilities</span>
        </h2>
        <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
          From concept to deployment — I build complete digital products with a focus on
          quality, performance, and exceptional user experience.
        </p>
      </motion.div>

      {/* Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
      >
        {services.map((service, i) => (
          <ServiceCard key={service.id} service={service} index={i} />
        ))}
      </motion.div>

      {/* Bottom callout */}
      <motion.div
        className="mt-12 text-center glass border border-white/[0.07] rounded-2xl p-8 relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportConfig}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600/5 via-transparent to-cyan-600/5" />
        <div className="relative z-10">
          <p className="text-gray-300 text-base mb-4">
            Have a project in mind?{' '}
            <span className="text-gradient font-semibold">Let&apos;s build something amazing together.</span>
          </p>
          <motion.a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="btn-primary inline-flex"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Start a Project
            <FiArrowUpRight />
          </motion.a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Services;
