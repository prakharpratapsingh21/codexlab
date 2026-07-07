"use client";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Accordion } from "../ui/Accordion";

export default function FAQSection({ faqs }) {
  if (!faqs || faqs.length === 0) return null;

  // Render 7 questions
  const homepageFaqs = faqs.slice(0, 7);

  return (
    <section className="py-24 relative overflow-hidden bg-dark-bg">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Title Panel */}
          <div className="lg:col-span-5 flex flex-col items-start justify-start">
            <SectionHeading
              badge="FAQ"
              title="Frequently Asked Questions"
              subtitle="Got questions about our bootcamps, courses, placement assistance, or development services? We have answered the most common questions here."
              className="mb-6"
            />
            <p className="text-sm text-gray-500 font-medium">
              Still have doubts? Reach out to us directly at{" "}
              <a href="mailto:info@codexlab.dev" className="text-primary hover:underline">
                info@codexlab.dev
              </a>
            </p>
          </div>

          {/* Accordion Panel */}
          <div className="lg:col-span-7 w-full">
            <Accordion items={homepageFaqs} />
          </div>

        </div>
      </Container>
    </section>
  );
}
