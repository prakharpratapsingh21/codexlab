"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaSearch } from "react-icons/fa";
import CourseCard from "../cards/CourseCard";

const categories = ["All", "Software Development", "Data Science & AI", "Design", "Cyber Security", "Cloud & Infrastructure", "Web3 & Blockchain"];

export default function CourseList({ initialCourses }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredCourses = initialCourses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col gap-10">
      
      {/* Search and Filter Bar Row */}
      <div className="flex flex-col lg:flex-row gap-6 items-stretch lg:items-center justify-between">
        {/* Search */}
        <div className="relative flex-grow max-w-md">
          <input
            type="text"
            placeholder="Search courses (e.g. Next.js, AI, Python)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full form-input pl-11 text-sm py-3"
          />
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
        </div>

        {/* Category Scroll Container */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none max-w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? "bg-primary text-white"
                  : "bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      {filteredCourses.length > 0 ? (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={course.id || idx}
              >
                <CourseCard course={course} index={idx} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        /* Empty State */
        <div className="glass-panel border border-glass-border rounded-2xl py-20 text-center flex flex-col items-center justify-center gap-4">
          <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-gray-500 mb-2">
            <FaSearch size={22} />
          </div>
          <h4 className="text-xl font-display font-bold text-white">No Programs Found</h4>
          <p className="text-gray-400 text-sm max-w-sm">
            We couldn&apos;t find any courses matching your search query. Try choosing another category or spelling the name differently.
          </p>
        </div>
      )}
      
    </div>
  );
}
