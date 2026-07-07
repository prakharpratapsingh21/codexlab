import { notFound } from "next/navigation";
import Link from "next/link";
import { FaRegCalendarAlt, FaTv, FaTools, FaCheck, FaArrowLeft, FaShieldAlt, FaMapMarkerAlt, FaUsers, FaUser } from "react-icons/fa";
import { fetchBootcampBySlug, fetchBootcamps } from "@/lib/api";
import { Container } from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import BootcampCard from "@/components/cards/BootcampCard";

export const revalidate = 3600;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const bootcamp = await fetchBootcampBySlug(slug);
  if (!bootcamp) return { title: "Cohort Not Found" };

  return {
    title: `${bootcamp.title}`,
    description: bootcamp.shortDescription,
  };
}

export default async function BootcampDetailPage({ params }) {
  const { slug } = await params;
  const bootcamp = await fetchBootcampBySlug(slug);

  if (!bootcamp) {
    notFound();
  }

  // Fetch other cohorts
  const allBootcamps = await fetchBootcamps();
  const otherBootcamps = allBootcamps.filter(b => b.slug !== slug).slice(0, 3);

  const bootcampFaqs = [
    { question: "Is this bootcamp recorded?", answer: "Yes. All live class lectures are recorded and uploaded to your student portal within 2 hours, with lifetime access." },
    { question: "What happens if I miss a live class?", answer: "You can watch the recording, look at the class notes, and clear any doubts during the weekday mentor sync-up sessions." },
    { question: "Will I get help with resumes and portfolio construction?", answer: "Yes. We conduct dedicated portfolio review calls, resume workshops, and referral drives during the final 3 weeks of the bootcamp." }
  ];

  return (
    <div className="relative py-20 bg-dark-bg min-h-screen">
      <div className="absolute top-10 right-10 w-[500px] h-[500px] glow-amber opacity-[0.08] blur-3xl pointer-events-none" />

      <Container className="pt-8">
        
        {/* Back Link */}
        <Link
          href="/bootcamps"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <FaArrowLeft size={10} />
          <span>Back to All Bootcamps</span>
        </Link>

        {/* Dynamic Splits Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Details Panel */}
          <div className="lg:col-span-8 flex flex-col gap-12">
            
            {/* Header Content */}
            <div className="flex flex-col items-start text-left">
              <div className="flex gap-2 mb-4">
                {bootcamp.live && <Badge variant="danger" className="animate-pulse">Live Cohort</Badge>}
                <Badge variant="glass">{bootcamp.mode}</Badge>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight mb-6">
                {bootcamp.title}
              </h1>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6 font-sans">
                {bootcamp.description}
              </p>

              {/* Meta details */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <FaRegCalendarAlt size={14} className="text-primary" />
                  <span>Next Batch: <strong className="text-white">{bootcamp.nextCohort}</strong></span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-gray-700" />
                <div className="flex items-center gap-2">
                  <FaTv size={14} className="text-primary" />
                  <span>{bootcamp.schedule}</span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-gray-700" />
                <div className="flex items-center gap-2">
                  <FaUser size={14} className="text-primary" />
                  <span>{bootcamp.instructor.split(" ")[0]} (Mentor)</span>
                </div>
              </div>
            </div>

            {/* Bootcamp Syllabus */}
            <div className="border-t border-glass-border pt-10">
              <h2 className="text-xl md:text-2xl font-display font-bold text-white mb-6">Syllabus Breakdown</h2>
              <div className="flex flex-col gap-4">
                {bootcamp.syllabus.map((module, idx) => (
                  <div key={idx} className="glass-panel border border-glass-border p-5 rounded-xl flex items-start gap-4">
                    <span className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary font-display font-bold text-sm shrink-0">
                      0{idx + 1}
                    </span>
                    <div className="text-left">
                      <h4 className="text-white font-display font-semibold text-base mb-1">
                        {module}
                      </h4>
                      <p className="text-xs text-gray-500">Live code-along + Homework challenge</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools Covered */}
            <div className="border-t border-glass-border pt-10">
              <h2 className="text-xl md:text-2xl font-display font-bold text-white mb-6">Tools & Stack Covered</h2>
              <div className="flex flex-wrap gap-3">
                {bootcamp.tools.map((tool, idx) => (
                  <span
                    key={idx}
                    className="bg-white/5 border border-glass-border px-4 py-2 rounded-xl text-sm text-gray-300 hover:border-primary/30 transition-colors"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Mentor Panel */}
            <div className="border-t border-glass-border pt-10">
              <h2 className="text-xl md:text-2xl font-display font-bold text-white mb-6">Lead Instructor</h2>
              <div className="glass-panel border border-glass-border p-6 rounded-2xl flex items-center gap-4 text-left">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <FaUser size={20} />
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-display font-bold text-white leading-tight mb-1">
                    {bootcamp.instructor}
                  </h3>
                  <span className="text-xs text-gray-500">Senior Industry Practitioner</span>
                </div>
              </div>
            </div>

            {/* Bootcamp FAQs */}
            <div className="border-t border-glass-border pt-10">
              <h2 className="text-xl md:text-2xl font-display font-bold text-white mb-6">Bootcamp FAQs</h2>
              <Accordion items={bootcampFaqs} />
            </div>

          </div>

          {/* Right Sticky Checkout Sidebar */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 w-full flex flex-col gap-6">
            <div className="glass-panel border border-glass-border/80 bg-[#0A0D16]/90 p-8 rounded-2xl shadow-xl flex flex-col gap-6 relative">
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
              
              {/* Status Header */}
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-primary uppercase tracking-widest">Cohort Booking</span>
                {bootcamp.live ? <Badge variant="danger">Limited Slots</Badge> : <Badge variant="warning">Pre-Register</Badge>}
              </div>

              {/* Price Details */}
              <div className="flex flex-col border-b border-glass-border/40 pb-6">
                <span className="text-gray-500 text-xs line-through mb-1">Original Fees: {bootcamp.originalPrice}</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-white font-display tracking-tight">{bootcamp.price}</span>
                  <span className="text-xs text-primary font-bold">(One-time Fee)</span>
                </div>
              </div>

              {/* Attributes checklist */}
              <div className="flex flex-col gap-4 text-sm text-gray-300">
                <div className="flex items-center gap-3">
                  <FaCheck className="text-primary shrink-0" size={12} />
                  <span>Live interactive classes (Sat & Sun)</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheck className="text-primary shrink-0" size={12} />
                  <span>1-on-1 Code reviews on Github</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheck className="text-primary shrink-0" size={12} />
                  <span>Dedicated Discord alumni server</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaCheck className="text-primary shrink-0" size={12} />
                  <span>Placement and referral assistance</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 mt-4">
                <a href={`/contact?type=enroll&bootcamp=${slug}`} className="w-full">
                  <Button variant="primary" size="lg" className="w-full">
                    Book Cohort Seat
                  </Button>
                </a>
                <a href="/contact?type=counselling" className="w-full">
                  <Button variant="outline" size="md" className="w-full">
                    Connect With Advisors
                  </Button>
                </a>
              </div>

              {/* Secure statement */}
              <div className="flex items-center justify-center gap-2 text-[10px] text-gray-500 text-center border-t border-glass-border/30 pt-4 mt-2">
                <FaShieldAlt size={12} className="text-gray-600" />
                <span>Secure checkouts with Stripe & Razorpay</span>
              </div>
            </div>
          </div>

        </div>

        {/* Related Bootcamps */}
        {otherBootcamps.length > 0 && (
          <div className="border-t border-glass-border pt-20 mt-20">
            <h2 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-10 text-left">Other Live Bootcamps</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherBootcamps.map((ob, idx) => (
                <BootcampCard key={ob.id || idx} bootcamp={ob} index={idx} />
              ))}
            </div>
          </div>
        )}

      </Container>
    </div>
  );
}
