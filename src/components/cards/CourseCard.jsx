"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaStar, FaRegClock, FaUsers, FaArrowRight } from "react-icons/fa";
import Badge from "../ui/Badge";

export default function CourseCard({ course, index = 0 }) {
  const {
    slug,
    title,
    shortDescription,
    duration,
    level,
    category,
    rating,
    reviewsCount,
    enrolledCount,
    price,
    originalPrice,
    image
  } = course;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group glass-panel rounded-2xl overflow-hidden flex flex-col h-full border border-glass-border hover:border-primary/30 transition-all duration-300 relative"
      whileHover={{ y: -6, boxShadow: "0 15px 35px -10px rgba(255, 107, 0, 0.12)" }}
    >
      {/* Course Image Wrapper */}
      <div className="relative aspect-video w-full overflow-hidden bg-gray-950">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute top-4 left-4 z-10">
          <Badge variant="primary">{category}</Badge>
        </div>
      </div>

      {/* Course Info Body */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Rating and Enrolled */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-1.5 text-amber-400">
            <FaStar size={14} />
            <span className="text-sm font-semibold text-white">{rating.toFixed(1)}</span>
            <span className="text-xs text-gray-500">({reviewsCount})</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-400 text-xs">
            <FaUsers size={14} className="text-primary/70" />
            <span>{enrolledCount.toLocaleString()}+ learners</span>
          </div>
        </div>

        {/* Title & Desc */}
        <h3 className="text-lg font-display font-bold text-white mb-2 leading-snug group-hover:text-primary transition-colors duration-300">
          <Link href={`/courses/${slug}`}>{title}</Link>
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
          {shortDescription}
        </p>

        {/* Attributes Footer */}
        <div className="grid grid-cols-2 gap-4 border-t border-glass-border/30 pt-4 mb-6 text-gray-400 text-xs">
          <div className="flex items-center gap-2">
            <FaRegClock size={12} className="text-primary" />
            <span>{duration}</span>
          </div>
          <div className="text-right">
            <span className="bg-white/5 border border-white/10 px-2 py-0.5 rounded text-[10px] uppercase font-semibold">
              {level}
            </span>
          </div>
        </div>

        {/* Pricing and Button */}
        <div className="flex items-center justify-between gap-4 mt-auto">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 line-through leading-none">{originalPrice}</span>
            <span className="text-xl font-bold text-white tracking-tight">{price}</span>
          </div>
          <Link
            href={`/courses/${slug}`}
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary group-hover:text-accent transition-colors duration-300"
          >
            <span>View Details</span>
            <FaArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
