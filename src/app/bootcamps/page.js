import { fetchBootcamps } from "@/lib/api";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import BootcampCard from "@/components/cards/BootcampCard";

export const revalidate = 3600;

export const metadata = {
  title: "Live Bootcamps",
  description: "Join our intensive, mentor-led live developer bootcamps. Weekend classes, direct feedback, and career accelerator support.",
};

export default async function BootcampsPage() {
  const bootcamps = await fetchBootcamps();

  return (
    <div className="py-20 relative min-h-screen">
      {/* Background glow decorator */}
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] glow-amber opacity-10 rounded-full blur-3xl pointer-events-none" />

      <Container className="pt-10">
        <SectionHeading
          badge="Live Accelerator"
          title="Weekend Live Bootcamps"
          subtitle="Designed for professionals and students who want to build real products. Get direct mentor reviews, participate in code alongs, and network with peers."
        />

        {/* Bootcamps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {bootcamps.map((bootcamp, idx) => (
            <BootcampCard key={bootcamp.id || idx} bootcamp={bootcamp} index={idx} />
          ))}
        </div>
      </Container>
    </div>
  );
}
