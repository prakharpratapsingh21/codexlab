"use client";
import { Container } from "../ui/Container";
import CounsellingForm from "../forms/CounsellingForm";

export default function FinalCTA() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#070911]">
      {/* Orange Gradient Glow Backdrop */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-3xl opacity-35 pointer-events-none animate-pulse-slow" />

      <Container>
        <div className="relative glass-panel rounded-3xl border border-glass-border overflow-hidden p-8 md:p-12 lg:p-16 shadow-2xl">
          {/* Subtle inner grid overlay */}
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Copy side */}
            <div className="lg:col-span-6 text-left flex flex-col items-start">
              <span className="text-primary text-xs font-bold tracking-widest uppercase mb-3 bg-primary/10 px-4 py-1.5 rounded-full border border-primary/20">
                Kickstart Today
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight mb-6">
                Ready to Accelerate Your Coding Career?
              </h2>
              <p className="text-gray-300 text-base leading-relaxed mb-8 max-w-lg">
                Schedule a free 1-on-1 session with our senior developer mentors. Get your resume audited, discuss technology career tracks, and discover how CODEXLAB can help you achieve your goals.
              </p>
              
              {/* Trust markers */}
              <div className="flex items-center gap-6 mt-4 divide-x divide-glass-border">
                <div>
                  <span className="block text-2xl font-display font-black text-white">4.8★</span>
                  <span className="text-xs text-gray-500 font-semibold uppercase">Alumni Rating</span>
                </div>
                <div className="pl-6">
                  <span className="block text-2xl font-display font-black text-white">100%</span>
                  <span className="text-xs text-gray-500 font-semibold uppercase">Mentor-Led Support</span>
                </div>
              </div>
            </div>

            {/* Embedded Form side */}
            <div className="lg:col-span-6 w-full">
              <div className="glass-panel bg-dark-bg/90 border border-glass-border/80 p-6 md:p-8 rounded-2xl shadow-xl">
                <h3 className="text-lg font-display font-bold text-white mb-1">Book Free Counselling</h3>
                <p className="text-xs text-gray-400 mb-6">Fill in details to reserve your calendar slot.</p>
                <CounsellingForm />
              </div>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}
