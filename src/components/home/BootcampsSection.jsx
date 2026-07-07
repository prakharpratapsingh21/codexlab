"use client";
import Link from "next/link";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import BootcampCard from "../cards/BootcampCard";
import Carousel from "../ui/Carousel";
import Button from "../ui/Button";

export default function BootcampsSection({ bootcamps }) {
  if (!bootcamps || bootcamps.length === 0) return null;

  return (
    <section className="py-24 relative overflow-hidden bg-[#070911]">
      {/* Background decoration */}
      <div className="absolute right-0 top-1/2 w-80 h-80 glow-accent opacity-10 blur-3xl pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Description Column */}
          <div className="lg:col-span-4 flex flex-col items-start text-left">
            <SectionHeading
              badge="Live Cohorts"
              title="Fast-Track Bootcamps"
              subtitle="Immersive, weekend-friendly programs led by engineering practitioners. Get production hands-on experience, code reviews, and live discussions."
              className="mb-8"
            />
            <div className="flex flex-col gap-4 mb-8">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm text-gray-300 font-medium">Interactive Weekend Classes</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm text-gray-300 font-medium">Weekly Pull Request Reviews</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm text-gray-300 font-medium">Access to Active Community</span>
              </div>
            </div>
            <Link href="/bootcamps">
              <Button variant="primary">Browse Bootcamps</Button>
            </Link>
          </div>

          {/* Right Slides Column */}
          <div className="lg:col-span-8 w-full relative">
            <Carousel slidesToShow={{ mobile: 1, tablet: 1.5, desktop: 2, wide: 2 }}>
              {bootcamps.map((bootcamp, idx) => (
                <BootcampCard key={bootcamp.id || idx} bootcamp={bootcamp} index={idx} />
              ))}
            </Carousel>
          </div>

        </div>
      </Container>
    </section>
  );
}
