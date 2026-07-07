"use client";
import { FaStar, FaQuoteRight } from "react-icons/fa";
import { motion } from "framer-motion";

export default function TestimonialCard({ testimonial, index = 0 }) {
  const { name, avatar, role, company, course, rating, text } = testimonial;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="glass-panel rounded-2xl p-8 border border-glass-border hover:border-glass-border/80 transition-all duration-300 relative flex flex-col h-full"
    >
      {/* Quote decoration */}
      <div className="absolute top-6 right-8 text-primary/10 select-none pointer-events-none">
        <FaQuoteRight size={38} />
      </div>

      {/* Ratings */}
      <div className="flex gap-1 mb-5">
        {[...Array(5)].map((_, idx) => (
          <FaStar
            key={idx}
            size={13}
            className={idx < rating ? "text-amber-400" : "text-gray-600"}
          />
        ))}
      </div>

      {/* Review Text */}
      <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6 italic flex-grow">
        &quot;{text}&quot;
      </p>

      {/* Student Profile Metadata */}
      <div className="flex items-center gap-4 mt-auto pt-6 border-t border-glass-border/30">
        <img
          src={avatar}
          alt={name}
          className="w-12 h-12 rounded-xl object-cover border border-glass-border bg-gray-900"
          loading="lazy"
        />
        <div className="flex flex-col">
          <span className="text-sm font-bold text-white leading-none mb-1">{name}</span>
          <span className="text-xs text-gray-500 mb-0.5">
            {role} @ <strong className="text-primary">{company}</strong>
          </span>
          <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-gray-400 self-start">
            {course}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
