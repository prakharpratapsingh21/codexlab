"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import GalleryCard from "../cards/GalleryCard";

const categories = ["All", "Hackathons", "Events", "Placements", "Workshops", "Coding Labs", "Campus Life"];

export default function GallerySection({ items }) {
  const [activeCategory, setActiveCategory] = useState("All");

  if (!items || items.length === 0) return null;

  const filteredItems = activeCategory === "All"
    ? items
    : items.filter(item => item.category === activeCategory);

  return (
    <section className="py-24 relative bg-dark-bg">
      <Container>
        <SectionHeading
          badge="Student Life"
          title="Inside CODEXLAB Campus"
          subtitle="Explore the daily routine at our hubs: design workshops, hackathons, peer labs, and placement celebrations."
          centered
        />

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-style Dynamic Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.slice(0, 12).map((item, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id || idx}
              >
                <GalleryCard item={item} index={idx} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
