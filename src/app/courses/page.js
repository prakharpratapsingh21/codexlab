import { fetchCourses } from "@/lib/api";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import CourseList from "@/components/course/CourseList";

export const revalidate = 3600; // Cache refresh hourly

export const metadata = {
  title: "Professional Courses",
  description: "Browse our premium engineering, analytics, and design courses. Learn from top FAANG practitioners and step up your career.",
};

export default async function CoursesPage() {
  const courses = await fetchCourses();

  return (
    <div className="py-20 relative min-h-screen">
      {/* Background glow decorator */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] glow-accent opacity-10 rounded-full blur-3xl pointer-events-none" />

      <Container className="pt-10">
        <SectionHeading
          badge="Curated Catalog"
          title="Professional Career Courses"
          subtitle="Explore our industry-validated training programs. Each course is integrated with live developer support, sandbox challenges, and job placement assistance."
        />
        
        {/* Render interactive search and course grid */}
        <CourseList initialCourses={courses} />
      </Container>
    </div>
  );
}
