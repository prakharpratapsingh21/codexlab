import { fetchServices } from "@/lib/api";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import ProjectEnquiryForm from "@/components/forms/ProjectEnquiryForm";
import ServiceCard from "@/components/cards/ServiceCard";
import { FaLaptopCode, FaMobileAlt, FaPalette, FaCloud, FaCogs, FaLightbulb, FaCheck, FaArrowRight } from "react-icons/fa";

const iconMap = {
  FaLaptopCode: FaLaptopCode,
  FaMobileAlt: FaMobileAlt,
  FaPalette: FaPalette,
  FaCloud: FaCloud,
  FaCogs: FaCogs,
  FaLightbulb: FaLightbulb
};

export const revalidate = 3600;

export const metadata = {
  title: "Software Development Services",
  description: "Elite web development, mobile apps, UI/UX design, cloud architecture, and custom SaaS engineering for scale.",
};

export default async function ServicesPage() {
  const services = await fetchServices();

  const processSteps = [
    { step: "01", name: "Diagnostic Audit", desc: "We review your existing codebase, analyze infrastructure costs, and map operational constraints." },
    { step: "02", name: "SLA Specs", desc: "Our architects author standard wireframes, entity diagrams, database schemas, and cost breakdowns." },
    { step: "03", name: "Agile Development", desc: "We run weekly sprints and host live deployments inside staging environments." },
    { step: "04", name: "DevOps & Release", desc: "We orchestrate CI/CD pipelines, configure cloud monitoring systems, and execute dry runs." }
  ];

  return (
    <div className="py-20 relative min-h-screen">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] glow-accent opacity-10 rounded-full blur-3xl pointer-events-none" />

      {/* Services Section */}
      <Container className="pt-10 mb-24">
        <SectionHeading
          badge="Elite Engineering"
          title="Software Development Services"
          subtitle="CODEXLAB delivers scalable, secure, and modern digital architectures. We design, deploy, and maintain custom solutions for startups and large enterprise operations."
        />

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {services.map((service, idx) => (
            <ServiceCard key={service.id || idx} service={service} index={idx} />
          ))}
        </div>
      </Container>

      {/* Process Flow Timeline */}
      <section className="py-20 border-y border-glass-border bg-[#070911] mb-24 relative overflow-hidden">
        <div className="absolute inset-0 glow-amber opacity-5 pointer-events-none" />
        <Container>
          <SectionHeading
            badge="Workflow"
            title="Our Engineering Process"
            subtitle="We follow a systematic, quality-focused development process to ensure that your software is delivered on time, within budget, and meets production requirements."
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative mt-16">
            {processSteps.map((step, idx) => (
              <div key={idx} className="glass-panel border border-glass-border p-6 rounded-2xl relative flex flex-col items-start text-left hover:border-primary/20 transition-all duration-300">
                {/* step indicator */}
                <span className="text-5xl font-display font-black text-primary/10 absolute top-4 right-6 select-none">{step.step}</span>
                <span className="text-primary text-xs font-bold uppercase tracking-wider block mb-3">Phase {step.step}</span>
                <h4 className="text-white font-display font-bold text-lg mb-2">{step.name}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Service Details Breakdown & Inquiry Form */}
      <Container id="discuss-project">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12">
          
          {/* Detailed Features list */}
          <div className="lg:col-span-6 flex flex-col items-start text-left gap-8">
            <SectionHeading
              badge="Enquiry Form"
              title="Launch Your Project With CODEXLAB"
              subtitle="Connect with our software architects to build production-grade web systems. Fill in the budget and specifications to obtain a blueprint estimation."
              className="mb-4"
            />
            
            <div className="flex flex-col gap-6 text-gray-300 text-sm md:text-base">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shrink-0 mt-0.5">
                  <FaCheck size={10} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Signed Non-Disclosure Agreements (NDA)</h4>
                  <p className="text-gray-400 text-sm">We prioritize IP protection. NDAs are signed before sharing custom specs or starting codebase diagnostics.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shrink-0 mt-0.5">
                  <FaCheck size={10} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Dedicated Product Squad</h4>
                  <p className="text-gray-400 text-sm">Every project is allocated a dedicated solution architect, frontend designer, full-stack engineer, and SRE engineer.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shrink-0 mt-0.5">
                  <FaCheck size={10} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Full Source-code Ownership</h4>
                  <p className="text-gray-400 text-sm">Complete repositories, server credentials, and API nodes are handed over to your team post-launch.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Project Enquiry Form */}
          <div className="lg:col-span-6 w-full">
            <div className="glass-panel border border-glass-border/80 bg-[#0A0D16]/95 p-8 rounded-2xl shadow-xl">
              <h3 className="text-xl font-display font-bold text-white mb-2">Request Consultation</h3>
              <p className="text-xs text-gray-400 mb-6">Describe your software specifications and estimated budgets.</p>
              <ProjectEnquiryForm />
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
}
