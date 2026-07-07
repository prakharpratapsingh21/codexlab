"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { FaPlay, FaGraduationCap, FaAward, FaCode, FaUsers } from "react-icons/fa";
import Button from "../ui/Button";
import Modal from "../ui/Modal";
import CounsellingForm from "../forms/CounsellingForm";

export default function Hero() {
  const [isOpen, setIsOpen] = useState(false);

  const floatingBadges = [
    { icon: <FaGraduationCap size={16} />, label: "95% Placement Rate", x: -40, y: -80, delay: 0.2 },
    { icon: <FaAward size={16} />, label: "Industry Mentors", x: 160, y: -180, delay: 0.4 },
    { icon: <FaCode size={16} />, label: "50+ Projects Built", x: -90, y: 120, delay: 0.6 },
    { icon: <FaUsers size={16} />, label: "15,000+ Students", x: 190, y: 80, delay: 0.8 }
  ];

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-20 overflow-hidden grid-bg">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] glow-accent rounded-full blur-3xl opacity-30 animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] glow-amber rounded-full blur-3xl opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Headline & Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white/5 border border-glass-border px-4 py-1.5 rounded-full text-xs font-semibold text-gray-300 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
            <span>Trusted by 150+ Tech Companies</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.1] mb-6"
          >
            Learn Software Engineering From{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Top 1% Builders
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-base md:text-lg lg:text-xl leading-relaxed mb-8 max-w-2xl font-sans"
          >
            Go beyond generic tutorials. Join live cohorts, build production-grade web systems, and secure high-paying engineering roles with direct 1-on-1 mentorship.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() => {
                const sec = document.getElementById("courses-sec");
                if (sec) sec.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explore Programs
            </Button>
            <Button
              variant="glass"
              size="lg"
              onClick={() => setIsOpen(true)}
            >
              Book Free Counselling
            </Button>
          </motion.div>
        </div>

        {/* Right Coding Mockup & Floating Badges */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          
          {/* Main Visual Laptop / Editor Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="w-full max-w-md aspect-square rounded-3xl border border-glass-border glass-panel relative p-5 shadow-2xl flex flex-col justify-between"
          >
            {/* Editor Top Control Bar */}
            <div className="flex items-center justify-between border-b border-glass-border pb-3 mb-4">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-[10px] text-gray-500 font-mono">codexlab-app.js</span>
            </div>

            {/* Mock Code Blocks */}
            <div className="font-mono text-xs md:text-sm text-gray-400 flex-grow flex flex-col gap-2.5 leading-relaxed overflow-hidden">
              <p className="text-gray-600">{"// Initiate career acceleration protocol"}</p>
              <p><span className="text-primary">const</span> codexlab = <span className="text-accent">new</span> Company({`{`}</p>
              <p className="pl-4">mission: <span className="text-emerald-400">&quot;Build Elite Engineers&quot;</span>,</p>
              <p className="pl-4">studentsTrained: <span className="text-purple-400">15000</span>,</p>
              <p className="pl-4">placementRate: <span className="text-purple-400">&quot;95%&quot;</span>,</p>
              <p className="pl-4">curriculum: <span className="text-emerald-400">&quot;Industry Capstones&quot;</span></p>
              <p>{`});`}</p>
              <p className="text-gray-600 mt-2">{"// Ready to deploy on Vercel..."}</p>
            </div>

            {/* Run Button simulation */}
            <div className="flex justify-between items-center border-t border-glass-border/30 pt-4 mt-4">
              <span className="text-[10px] text-primary font-bold tracking-wider uppercase">Status: Success</span>
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <FaPlay size={10} />
              </div>
            </div>
          </motion.div>

          {/* Floating Badges */}
          {floatingBadges.map((badge, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, y: [0, -8, 0] }}
              transition={{
                delay: badge.delay,
                y: { repeat: Infinity, duration: 5, ease: "easeInOut" }
              }}
              className="absolute hidden md:flex items-center gap-2 bg-dark-bg/85 border border-glass-border shadow-xl px-4 py-2 rounded-2xl text-xs font-semibold text-white pointer-events-none"
              style={{
                transform: `translate(${badge.x}px, ${badge.y}px)`
              }}
            >
              <span className="text-primary">{badge.icon}</span>
              <span>{badge.label}</span>
            </motion.div>
          ))}

        </div>

      </div>

      {/* Career Counselling Modal */}
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Book a Free Counselling Session">
        <p className="text-sm text-gray-400 mb-6 -mt-2">
          Connect with our career consultants to map your learning roadmap and explore job placements.
        </p>
        <CounsellingForm onSuccess={() => setIsOpen(false)} />
      </Modal>
    </section>
  );
}
