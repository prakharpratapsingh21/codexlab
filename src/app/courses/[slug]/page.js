import { notFound } from "next/navigation";
import Link from "next/link";
import { FaStar, FaRegClock, FaUsers, FaCheck, FaCertificate, FaGraduationCap, FaArrowLeft, FaShieldAlt } from "react-icons/fa";
import { fetchCourseBySlug, fetchCourses } from "@/lib/api";
import { Container } from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import CourseCard from "@/components/cards/CourseCard";
import TestimonialCard from "@/components/cards/TestimonialCard";

export const revalidate = 3600;

// Dynamic Metadata Generation
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const course = await fetchCourseBySlug(slug);
  if (!course) return { title: "Course Not Found" };

  return {
    title: `${course.title}`,
    description: course.shortDescription,
  };
}

export default async function CourseDetailPage({ params }) {
  const { slug } = await params;
  const course = await fetchCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  // Fetch other courses for related section
  const allCourses = await fetchCourses();
  const relatedCourses = allCourses.filter(c => c.slug !== slug).slice(0, 3);

  // General FAQs fallback if course doesn't have specific ones
  const detailsFaqs = course.faqs && course.faqs.length > 0
    ? course.faqs
    : [
        { question: "How long will I have access to course contents?", answer: "Enrolling gives you lifetime access to all learning materials, recorded videos, templates, and coding sandboxes." },
        { question: "Can I pay course fees in installments?", answer: "Yes, we support No-Cost EMI options for credit and debit cards up to 12 months. Choose EMI options on checkouts." }
      ];

  return (
    <div className="relative py-20 bg-dark-bg min-h-screen">
      {/* Glow Effects */}
      <div className="absolute top-10 left-10 w-[500px] h-[500px] glow-accent opacity-[0.08] blur-3xl pointer-events-none" />

      <Container className="pt-8">
        
        {/* Back Link */}
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <FaArrowLeft size={10} />
          <span>Back to All Courses</span>
        </Link>

        {/* Dynamic Splits Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Details Panel */}
          <div className="lg:col-span-8 flex flex-col gap-12">
            
            {/* Header Content */}
            <div className="flex flex-col items-start text-left">
              <Badge variant="primary" className="mb-4">{course.category}</Badge>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight mb-6">
                {course.title}
              </h1>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6 font-sans">
                {course.description}
              </p>

              {/* Course Meta Row */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300">
                <div className="flex items-center gap-1.5 text-amber-400">
                  <FaStar size={14} />
                  <span className="font-bold text-white">{course.rating}</span>
                  <span className="text-gray-500">({course.reviewsCount} reviews)</span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-gray-700" />
                <div className="flex items-center gap-1.5">
                  <FaRegClock className="text-primary" size={14} />
                  <span>{course.duration}</span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-gray-700" />
                <div className="flex items-center gap-1.5">
                  <FaUsers className="text-primary" size={14} />
                  <span>{course.enrolledCount.toLocaleString()}+ Enrolled</span>
                </div>
              </div>
            </div>

            {/* Course Highlights */}
            <div className="border-t border-glass-border pt-10">
              <h2 className="text-xl md:text-2xl font-display font-bold text-white mb-6">Program Highlights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.highlights.map((highlight, idx) => (
                  <div key={idx} className="glass-panel border border-glass-border p-4 rounded-xl flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shrink-0 mt-0.5">
                      <FaCheck size={10} />
                    </div>
                    <span className="text-gray-300 text-sm md:text-base">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum Timeline */}
            <div className="border-t border-glass-border pt-10">
              <h2 className="text-xl md:text-2xl font-display font-bold text-white mb-6">Course Syllabus</h2>
              <div className="flex flex-col gap-6 relative pl-6 border-l border-glass-border/60">
                {course.curriculum.map((module, idx) => (
                  <div key={idx} className="relative group">
                    {/* timeline node icon */}
                    <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-primary border-4 border-dark-bg transition-scale duration-300 group-hover:scale-125" />
                    
                    <div className="glass-panel border border-glass-border p-6 rounded-2xl">
                      <span className="text-primary text-xs font-bold uppercase tracking-wider block mb-2">{module.week}</span>
                      <h4 className="text-white font-display font-bold text-base md:text-lg mb-3">
                        {module.topics[0] || "Module Content"}
                      </h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-400 text-sm">
                        {module.topics.map((topic, tidx) => (
                          <li key={tidx} className="flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-primary" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools Covered */}
            <div className="border-t border-glass-border pt-10">
              <h2 className="text-xl md:text-2xl font-display font-bold text-white mb-6">Tools & Tech Covered</h2>
              <div className="flex flex-wrap gap-3">
                {course.tools.map((tool, idx) => (
                  <span
                    key={idx}
                    className="bg-white/5 border border-glass-border px-4 py-2 rounded-xl text-sm text-gray-300 hover:border-primary/30 transition-colors"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Projects Included */}
            {course.projects && course.projects.length > 0 && (
              <div className="border-t border-glass-border pt-10">
                <h2 className="text-xl md:text-2xl font-display font-bold text-white mb-6 font-display">Hands-On Capstone Projects</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {course.projects.map((proj, idx) => (
                    <div key={idx} className="glass-panel border border-glass-border p-6 rounded-2xl flex flex-col justify-between h-full">
                      <div>
                        <span className="text-[10px] text-primary uppercase font-bold tracking-widest block mb-2">Project 0{idx+1}</span>
                        <h4 className="text-white font-display font-bold text-base md:text-lg mb-3">{proj.name}</h4>
                        <p className="text-gray-400 text-sm leading-relaxed mb-4">{proj.description}</p>
                      </div>
                      <span className="text-[10px] text-gray-500 font-semibold mt-auto block">Industry Grade Blueprint</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certification */}
            <div className="border-t border-glass-border pt-10">
              <div className="glass-panel border border-primary/20 bg-primary/5 p-6 md:p-8 rounded-2xl flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
                <div className="absolute right-0 bottom-0 w-48 h-48 glow-accent opacity-20 pointer-events-none rounded-full blur-2xl" />
                <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shrink-0 shadow-lg">
                  <FaCertificate size={28} />
                </div>
                <div className="text-left flex-grow">
                  <h3 className="text-lg md:text-xl font-display font-bold text-white mb-2">Verify Career Credentials</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-3">
                    Receive a blockchain-verifiable {course.certification} after completing projects, assignments, and capstone submissions. Show it off to hiring managers.
                  </p>
                  <span className="text-xs text-primary font-bold">Sharable on LinkedIn & Resumes</span>
                </div>
              </div>
            </div>

            {/* Instructor */}
            <div className="border-t border-glass-border pt-10">
              <h2 className="text-xl md:text-2xl font-display font-bold text-white mb-6">Your Instructor</h2>
              <div className="glass-panel border border-glass-border p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-start">
                <img
                  src={course.instructor.avatar}
                  alt={course.instructor.name}
                  className="w-20 h-20 rounded-2xl object-cover border border-glass-border bg-gray-900 shrink-0"
                />
                <div className="text-left">
                  <h3 className="text-lg font-display font-bold text-white leading-tight mb-1">{course.instructor.name}</h3>
                  <span className="text-sm text-primary font-medium block mb-3">{course.instructor.role}</span>
                  <p className="text-gray-400 text-sm leading-relaxed">{course.instructor.bio}</p>
                </div>
              </div>
            </div>

            {/* Eligibility */}
            <div className="border-t border-glass-border pt-10">
              <h2 className="text-xl md:text-2xl font-display font-bold text-white mb-4">Eligibility & Prerequisites</h2>
              <div className="glass-panel border border-glass-border p-6 rounded-2xl flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-0.5">
                  <FaGraduationCap size={16} />
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-semibold text-white mb-1">Target Audience</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{course.eligibility}</p>
                </div>
              </div>
            </div>

            {/* Course FAQs */}
            <div className="border-t border-glass-border pt-10">
              <h2 className="text-xl md:text-2xl font-display font-bold text-white mb-6">Program FAQs</h2>
              <Accordion items={detailsFaqs} />
            </div>

          </div>

          {/* Right Sticky Checkout Sidebar */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 w-full flex flex-col gap-6">
            <div className="glass-panel border border-glass-border/80 bg-[#0A0D16]/90 p-8 rounded-2xl shadow-xl flex flex-col gap-6 relative">
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
              
              {/* Badge */}
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-primary uppercase tracking-widest">Self-Paced + Mentorship</span>
                <Badge variant="success">Active Enrollment</Badge>
              </div>

              {/* Price details */}
              <div className="flex flex-col border-b border-glass-border/40 pb-6">
                <span className="text-gray-500 text-xs line-through mb-1">Original Fees: {course.originalPrice}</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-white font-display tracking-tight">{course.price}</span>
                  <span className="text-xs text-primary font-bold">(Inclusive of GST)</span>
                </div>
              </div>

              {/* Attributes checklist */}
              <div className="flex flex-col gap-4 text-sm text-gray-300">
                <div className="flex items-center gap-3">
                  <FaCheck className="text-primary shrink-0" size={12} />
                  <span>24/7 Discord Community support</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheck className="text-primary shrink-0" size={12} />
                  <span>1-on-1 Monthly Mentor audits</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheck className="text-primary shrink-0" size={12} />
                  <span>Interactive coding challenges</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheck className="text-primary shrink-0" size={12} />
                  <span>Lifetime content updates</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 mt-4">
                <a href={`/contact?type=enroll&course=${slug}`} className="w-full">
                  <Button variant="primary" size="lg" className="w-full">
                    Enroll in Program
                  </Button>
                </a>
                <a href="/contact?type=callback" className="w-full">
                  <Button variant="outline" size="md" className="w-full">
                    Request Career Counselling
                  </Button>
                </a>
              </div>

              {/* Trust statement */}
              <div className="flex items-center justify-center gap-2 text-[10px] text-gray-500 text-center border-t border-glass-border/30 pt-4 mt-2">
                <FaShieldAlt size={12} className="text-gray-600" />
                <span>100% Refundable within 7 Days of Purchase</span>
              </div>
            </div>
          </div>

        </div>

        {/* Related courses */}
        {relatedCourses.length > 0 && (
          <div className="border-t border-glass-border pt-20 mt-20">
            <h2 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-10 text-left">Similar Programs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedCourses.map((rc, idx) => (
                <CourseCard key={rc.id || idx} course={rc} index={idx} />
              ))}
            </div>
          </div>
        )}

      </Container>
    </div>
  );
}
