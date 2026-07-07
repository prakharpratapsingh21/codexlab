// Reusable Section Heading Component
"use client";
import { motion } from "framer-motion";

export function SectionHeading({
  title,
  subtitle,
  badge,
  centered = false,
  className = ""
}) {
  return (
    <div className={`flex flex-col mb-12 ${centered ? "items-center text-center" : "items-start"} ${className}`}>
      {badge && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary text-xs font-bold tracking-widest uppercase mb-3 bg-primary/10 px-4 py-1.5 rounded-full border border-primary/20"
        >
          {badge}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 mt-4 max-w-2xl text-base md:text-lg leading-relaxed font-sans"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
