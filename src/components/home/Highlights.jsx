"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Container } from "../ui/Container";

function Counter({ targetValue, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime = null;
    const duration = 1800; // 1.8 seconds

    const animateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const rate = Math.min(progress / duration, 1);
      
      // Ease out quad
      const easedRate = rate * (2 - rate);
      setCount(Math.floor(easedRate * targetValue));

      if (progress < duration) {
        requestAnimationFrame(animateCount);
      } else {
        setCount(targetValue);
      }
    };

    requestAnimationFrame(animateCount);
  }, [isInView, targetValue]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Highlights({ stats }) {
  if (!stats || stats.length === 0) return null;

  return (
    <section className="py-20 relative border-y border-glass-border bg-[#070911]">
      <div className="absolute inset-0 glow-accent opacity-5 pointer-events-none" />
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-4 divide-y divide-glass-border/30 lg:divide-y-0 lg:divide-x divide-solid">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id || idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="flex flex-col items-center justify-center text-center p-4 lg:p-2"
            >
              <div className="font-display font-black text-4xl md:text-5xl text-white tracking-tight mb-2 bg-gradient-to-r from-primary via-white to-accent bg-clip-text text-transparent">
                <Counter targetValue={stat.numericValue} suffix={stat.suffix} />
              </div>
              <span className="text-gray-400 text-xs md:text-sm font-medium uppercase tracking-wider">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
