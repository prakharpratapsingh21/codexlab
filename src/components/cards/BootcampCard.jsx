"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaRegCalendarAlt, FaTv, FaTools, FaChevronRight } from "react-icons/fa";
import Badge from "../ui/Badge";

export default function BootcampCard({ bootcamp, index = 0 }) {
  const {
    slug,
    title,
    shortDescription,
    duration,
    schedule,
    mode,
    live,
    price,
    nextCohort,
    image,
    tools
  } = bootcamp;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group glass-panel rounded-2xl overflow-hidden flex flex-col h-full border border-glass-border hover:border-primary/25 transition-all duration-300"
      whileHover={{ y: -6, boxShadow: "0 15px 35px -10px rgba(255, 107, 0, 0.1)" }}
    >
      {/* Visual Image Header */}
      <div className="relative aspect-video w-full overflow-hidden bg-gray-950">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Live Indicator overlay */}
        <div className="absolute top-4 left-4 z-10 flex gap-2">
          {live && <Badge variant="danger" className="animate-pulse">Live Now</Badge>}
          <Badge variant="glass">{mode}</Badge>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        {/* Meta Schedule info */}
        <div className="flex flex-col gap-2.5 mb-4 text-gray-400 text-xs border-b border-glass-border/30 pb-4">
          <div className="flex items-center gap-2">
            <FaRegCalendarAlt size={12} className="text-primary" />
            <span>Next Cohort: <strong className="text-white">{nextCohort}</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <FaTv size={12} className="text-primary" />
            <span>{schedule}</span>
          </div>
        </div>

        {/* Content */}
        <h3 className="text-lg font-display font-bold text-white mb-2 leading-snug group-hover:text-primary transition-colors">
          <Link href={`/bootcamps/${slug}`}>{title}</Link>
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
          {shortDescription}
        </p>

        {/* Tools Badges */}
        {tools && tools.length > 0 && (
          <div className="mb-6">
            <span className="text-gray-500 text-[10px] uppercase font-bold tracking-wider block mb-2">Tools Covered:</span>
            <div className="flex flex-wrap gap-1.5">
              {tools.slice(0, 4).map((tool) => (
                <span
                  key={tool}
                  className="bg-white/5 border border-white/5 px-2 py-0.5 rounded text-[10px] text-gray-400"
                >
                  {tool}
                </span>
              ))}
              {tools.length > 4 && (
                <span className="text-[10px] text-gray-500 self-center">+{tools.length - 4} more</span>
              )}
            </div>
          </div>
        )}

        {/* Action Bottom */}
        <div className="flex items-center justify-between gap-4 mt-auto border-t border-glass-border/20 pt-4">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500">Fees</span>
            <span className="text-lg font-bold text-white leading-none">{price}</span>
          </div>
          <Link
            href={`/bootcamps/${slug}`}
            className="flex items-center gap-2 bg-gradient-to-r from-primary to-accent hover:from-primary-dark hover:to-primary text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md transition-colors"
          >
            <span>Reserve Slot</span>
            <FaChevronRight size={8} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
