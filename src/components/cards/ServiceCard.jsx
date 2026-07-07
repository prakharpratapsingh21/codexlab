"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaLaptopCode, FaMobileAlt, FaPalette, FaCloud, FaCogs, FaLightbulb, FaArrowRight } from "react-icons/fa";

const iconMap = {
  FaLaptopCode: FaLaptopCode,
  FaMobileAlt: FaMobileAlt,
  FaPalette: FaPalette,
  FaCloud: FaCloud,
  FaCogs: FaCogs,
  FaLightbulb: FaLightbulb
};

export default function ServiceCard({ service, index = 0 }) {
  const { slug, title, description, icon } = service;
  
  const IconComponent = iconMap[icon] || FaLaptopCode;

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group glass-panel rounded-2xl p-8 border border-glass-border hover:border-primary/25 transition-all duration-300 flex flex-col h-full relative"
      whileHover={{ y: -6, boxShadow: "0 15px 30px -10px rgba(255, 107, 0, 0.08)" }}
    >
      {/* Icon Area */}
      <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300 group-hover:scale-110">
        <IconComponent size={24} />
      </div>

      {/* Content */}
      <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
        {description}
      </p>

      {/* CTA Trigger */}
      <div className="mt-auto pt-4 border-t border-glass-border/20 flex items-center justify-between">
        <Link
          href="/contact?type=service"
          className="text-xs font-bold text-primary group-hover:text-accent tracking-wider uppercase flex items-center gap-2"
        >
          <span>Discuss Project</span>
          <FaArrowRight size={10} className="group-hover:translate-x-1.5 transition-transform" />
        </Link>
        <Link
          href={`/services#${slug}`}
          className="text-xs text-gray-500 hover:text-white transition-colors"
        >
          Learn more
        </Link>
      </div>
    </motion.div>
  );
}
