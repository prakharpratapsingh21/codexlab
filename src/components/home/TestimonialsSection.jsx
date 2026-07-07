"use client";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import TestimonialCard from "../cards/TestimonialCard";
import Carousel from "../ui/Carousel";

export default function TestimonialsSection({ testimonials }) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section className="py-24 relative overflow-hidden bg-dark-bg">
      {/* Background glow overlay */}
      <div className="absolute right-10 top-10 w-96 h-96 glow-amber opacity-5 rounded-full blur-3xl pointer-events-none" />

      <Container>
        <SectionHeading
          badge="Reviews & Feedback"
          title="What Our Alumni Say"
          subtitle="Discover stories of professional career transformations from our students working across global engineering departments."
          centered
        />

        <div className="w-full relative">
          <Carousel slidesToShow={{ mobile: 1, tablet: 2, desktop: 3, wide: 3 }} interval={5000}>
            {testimonials.map((t, idx) => (
              <TestimonialCard key={t.id || idx} testimonial={t} index={idx} />
            ))}
          </Carousel>
        </div>
      </Container>
    </section>
  );
}
