import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaGraduationCap, FaCodeBranch, FaHandsHelping, FaLock } from "react-icons/fa";

export const metadata = {
  title: "About Us",
  description: "Learn about the mission, values, and senior mentor network behind CODEXLAB EdTech systems.",
};

export default function AboutPage() {
  const values = [
    { icon: <FaGraduationCap size={20} />, title: "Student Outcomes First", desc: "We structure curriculum, references, and referral networks around one goal: accelerating your career growth." },
    { icon: <FaCodeBranch size={20} />, title: "Production Grade Rigor", desc: "No sandbox code snippets. Our students build and audit real microservice systems deployed on live cloud nodes." },
    { icon: <FaHandsHelping size={20} />, title: "1-on-1 Mentorship", desc: "Direct pull request evaluations, resume audits, and calendar syncs with engineers from top tech companies." },
    { icon: <FaLock size={20} />, title: "Trust and Transparency", desc: "Verifiable student placements, public curriculum timelines, and transparent refund policies." }
  ];

  const team = [
    { name: "Prakhar Pratap Singh", role: "Co-Founder & Chief Architect", bio: "Next.js core expert and former lead full-stack consultant. Passionate about teaching modern web systems.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150" },
    { name: "Siddharth Sharma", role: "Co-Founder & Director of Academics", bio: "Former Lead Software Engineer at Microsoft. Expert in distributed systems design and backend caching.", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150" },
    { name: "Dr. Ananya Iyer", role: "Head of AI & Data Science", bio: "Former senior data researcher at Uber. Holds a PhD in Deep Learning neural networks and computer vision.", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150" }
  ];

  return (
    <div className="py-20 relative min-h-screen">
      {/* Background glow decorators */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] glow-accent opacity-10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Vision Header */}
      <Container className="pt-10 mb-20">
        <SectionHeading
          badge="Our Mission"
          title="Bridging the Gap Between Learning & Building"
          subtitle="CODEXLAB was founded by software engineers who saw a major gap between traditional university computer science degrees and the actual engineering requirements of high-growth tech startups."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12 items-center text-left leading-relaxed text-gray-300">
          <p>
            Traditional education focuses heavily on syntax memorization and isolated scripting exercises. CODEXLAB replaces this outdated approach with <strong>production-grade engineering challenges</strong>. Our students interact with Git hooks, deploy containerized clusters, build database schemas, and write automated tests from day one.
          </p>
          <p>
            Simultaneously, our enterprise division engineers complex software systems for startups and mid-market organizations. This unique structure ensures that our academic curriculum is always aligned with the latest live production standards.
          </p>
        </div>
      </Container>

      {/* Core Values grid */}
      <section className="py-20 border-y border-glass-border bg-[#070911] mb-20 relative overflow-hidden">
        <div className="absolute inset-0 glow-amber opacity-5 pointer-events-none" />
        <Container>
          <SectionHeading
            badge="Operating Principles"
            title="Our Core Values"
            subtitle="The philosophies that guide how we coach engineers and engineer enterprise products daily."
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {values.map((v, idx) => (
              <div key={idx} className="glass-panel border border-glass-border p-6 rounded-2xl flex gap-5 text-left items-start">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  {v.icon}
                </div>
                <div>
                  <h4 className="text-white font-display font-bold text-base md:text-lg mb-2">{v.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Mentor/Team Section */}
      <Container>
        <SectionHeading
          badge="Leadership & Mentors"
          title="Meet Our Founders & Experts"
          subtitle="Our courses are designed and taught by senior developers and product managers who have built products at scale."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {team.map((t, idx) => (
            <div key={idx} className="glass-panel border border-glass-border p-6 rounded-2xl flex flex-col items-center text-center gap-4">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-24 h-24 rounded-2xl object-cover border border-glass-border bg-gray-950 shadow-md"
              />
              <div className="flex flex-col gap-1">
                <h4 className="text-white font-display font-bold text-lg">{t.name}</h4>
                <span className="text-xs text-primary font-bold">{t.role}</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                {t.bio}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
