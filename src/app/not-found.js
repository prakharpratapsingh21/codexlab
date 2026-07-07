import Link from "next/link";
import { FaHouse, FaBookOpen } from "react-icons/fa6";
import { Container } from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist or may have been moved.",
};

export default function NotFound() {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center py-24 overflow-hidden">
      {/* Background glow decorators */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] glow-accent opacity-10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] glow-amber opacity-10 rounded-full blur-3xl pointer-events-none" />

      <Container className="text-center flex flex-col items-center gap-6 relative z-10">
        <span className="text-8xl md:text-9xl font-display font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent tracking-tight">
          404
        </span>

        <h1 className="text-2xl md:text-3xl font-display font-bold text-white">
          This Page Took a Wrong Turn
        </h1>

        <p className="text-gray-400 text-sm md:text-base max-w-md leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist, may have been renamed, or has moved somewhere else.
          Let&apos;s get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <Link href="/">
            <Button variant="primary" size="lg" icon={<FaHouse size={14} />} iconPosition="left">
              Back to Home
            </Button>
          </Link>
          <Link href="/courses">
            <Button variant="outline" size="lg" icon={<FaBookOpen size={14} />} iconPosition="left">
              Browse Courses
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
