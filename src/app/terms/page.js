import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = {
  title: "Terms of Use",
  description: "Read the Terms of Use of CODEXLAB. Learn about our course enrollments, cohort memberships, and client service rules.",
};

export default function TermsPage() {
  return (
    <div className="py-20 relative min-h-screen bg-dark-bg text-gray-300">
      <Container className="pt-10 max-w-4xl text-left leading-relaxed">
        <SectionHeading
          title="Terms of Use"
          subtitle="Last updated: July 06, 2026"
        />

        <div className="flex flex-col gap-8 mt-12 text-sm md:text-base border-t border-glass-border/30 pt-8">
          <p>
            Welcome to CODEXLAB. By accessing our website, subscribing to newsletters, booking free career guidance sessions, enrolling in live cohorts, or hiring our software consulting teams, you agree to comply with and be bound by the following Terms of Use.
          </p>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-display font-bold text-white">1. Course Enrollment and Account Rules</h3>
            <p>
              When creating accounts to access courses or bootcamps:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>You must supply accurate, complete contact credentials.</li>
              <li>You are responsible for securing your portal session. Sharing login access with other users is strictly prohibited and results in immediate account suspension without refund.</li>
              <li>Courses are for personal learning purposes only. Commercial resale of material is illegal.</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-display font-bold text-white">2. Payments and Billing</h3>
            <p>
              Enrollment fees are billed upfront or via specified EMI plans. Transactions are processed via certified external gateways. Failed transactions must be settled before resuming live cohort access. We reserve the right to revise course prices at any time.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-display font-bold text-white">3. Intellectual Property Rights</h3>
            <p>
              All video recordings, code templates, slides, design layouts, and database structures provided by CODEXLAB remain our proprietary intellectual property.
            </p>
            <p>
              However, **source code written by you** during exercises, capstone projects, or github pull requests belongs fully to you. You are free to license your capstones as you see fit.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-display font-bold text-white">4. Client Services parameters</h3>
            <p>
              IT and Software engineering contract scopes, deliverables, timelines, and SLA parameters are governed separately by specific Service Level Agreements signed between CODEXLAB and our corporate clients.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-display font-bold text-white">5. Governing Law</h3>
            <p>
              These Terms of Use are governed by and construed in accordance with the laws of India, without giving effect to conflicts of law principles. Any legal actions must be filed inside courts in Bengaluru, Karnataka.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
