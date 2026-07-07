// Accordion.jsx
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaAngleDown } from "react-icons/fa";

export function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.id || idx}
            className={`glass-panel rounded-2xl border transition-all duration-300 ${
              isOpen ? "border-primary/35 bg-dark-bg/80" : "border-glass-border hover:border-white/10"
            }`}
          >
            <button
              onClick={() => toggle(idx)}
              className="w-full flex items-center justify-between px-6 py-5 text-left font-display font-semibold text-white text-base md:text-lg focus:outline-none"
              aria-expanded={isOpen}
            >
              <span>{item.question}</span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="text-primary mt-0.5"
              >
                <FaAngleDown size={18} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-1 text-sm md:text-base text-gray-400 leading-relaxed border-t border-glass-border/25">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

