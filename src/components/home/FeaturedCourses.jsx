"use client";
import Link from "next/link";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import CourseCard from "../cards/CourseCard";
import Button from "../ui/Button";

export default function FeaturedCourses({ courses }) {
  if (!courses || courses.length === 0) return null;

  // Show top 3 courses on the homepage
  const featured = courses.slice(0, 3);

  return (
    <section id="courses-sec" className="py-24 relative overflow-hidden bg-dark-bg">
      <Container>
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            badge="Featured Programs"
            title="Courses That Build Real Careers"
            subtitle="Acquire engineering, analytics, and design capabilities mapped to modern software standards."
            className="mb-0"
          />
          <Link href="/courses">
            <Button variant="outline">View All Courses</Button>
          </Link>
        </div>

        {/* Course Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((course, idx) => (
            <CourseCard key={course.id || idx} course={course} index={idx} />
          ))}
        </div>
      </Container>
    </section>
  );
}
