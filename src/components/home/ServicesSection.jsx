"use client";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import ServiceCard from "../cards/ServiceCard";

export default function ServicesSection({ services }) {
  if (!services || services.length === 0) return null;

  return (
    <section className="py-24 relative overflow-hidden bg-[#070911]">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-0 w-96 h-96 glow-accent opacity-5 blur-3xl pointer-events-none" />

      <Container>
        <SectionHeading
          badge="Enterprise Solutions"
          title="Software Development Services"
          subtitle="We engineer robust digital platforms for startups and enterprise clients. Leverage our architectural prowess to launch products faster."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <ServiceCard key={service.id || idx} service={service} index={idx} />
          ))}
        </div>
      </Container>
    </section>
  );
}
