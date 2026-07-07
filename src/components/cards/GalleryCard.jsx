"use client";
import { motion } from "framer-motion";

export default function GalleryCard({ item, index = 0 }) {
  const { title, category, url } = item;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.03 }}
      className="group relative overflow-hidden rounded-2xl aspect-[4/3] bg-gray-950 border border-glass-border flex items-end cursor-pointer"
    >
      {/* Background Image */}
      <img
        src={url}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
        loading="lazy"
      />

      {/* Gradient Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />

      {/* Caption Content */}
      <div className="relative p-5 w-full transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
        <span className="text-[10px] bg-primary/20 text-primary border border-primary/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider mb-2 inline-block">
          {category}
        </span>
        <h4 className="text-white text-base font-display font-semibold truncate">
          {title}
        </h4>
      </div>
    </motion.div>
  );
}
