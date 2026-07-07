"use client";
import { Container } from "../ui/Container";

const carouselCards = [
  {
    title: "High-Tech Campus",
    label: "Campus",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600"
  },
  {
    title: "Collaborative Workshops",
    label: "Workshop",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600"
  },
  {
    title: "24-Hour Hackathons",
    label: "Hackathon",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=600"
  },
  {
    title: "Interactive Coding Sessions",
    label: "Coding Session",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600"
  }
];

export default function UnderHeroCarousel() {
  return (
    <section className="pb-16 pt-0 bg-dark-bg relative z-10 -mt-8">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {carouselCards.map((card, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] bg-gray-900 border border-glass-border shadow-lg"
            >
              {/* Image */}
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                loading="lazy"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

              {/* Title & Tag */}
              <div className="absolute bottom-5 left-5 right-5 text-left">
                <span className="text-[9px] uppercase tracking-widest font-black text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded mb-2 inline-block">
                  {card.label}
                </span>
                <h4 className="text-white text-sm md:text-base font-display font-bold leading-tight">
                  {card.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
