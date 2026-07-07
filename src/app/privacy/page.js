import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = {
  title: "Privacy Policy",
  description: "Read the Privacy Policy of CODEXLAB to understand how we collect, store, and manage user data.",
};

export default function PrivacyPage() {
  return (
    <div className="py-20 relative min-h-screen bg-dark-bg text-gray-300">
      <Container className="pt-10 max-w-4xl text-left leading-relaxed">
        <SectionHeading
          title="Privacy Policy"
          subtitle="Last updated: July 06, 2026"
        />

        <div className="flex flex-col gap-8 mt-12 text-sm md:text-base border-t border-glass-border/30 pt-8">
          <p>
            At CODEXLAB, we prioritize the protection and security of your personal data. This Privacy Policy documents how we collect, utilize, and safeguard information when you use our website, buy programs, register for free counselling, or contact our consulting teams.
          </p>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-display font-bold text-white">1. Information We Collect</h3>
            <p>
              We collect user details to provide training services and process inquiries:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li><strong>Contact Information:</strong> Name, email address, telephone number, and communication notes.</li>
              <li><strong>Billing Information:</strong> Invoice address, selected EMIs, transaction tokens, and billing logs. We do not store credit card keys directly (payments are processed via Stripe or Razorpay).</li>
              <li><strong>Analytical Usage:</strong> IP address, device specs, browser tags, referral URLs, and pages visited.</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-display font-bold text-white">2. How We Use Your Information</h3>
            <p>
              Your data is collected to improve our delivery standards:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>To answer admissions requests and career counselling bookings.</li>
              <li>To authorize course portal portals and evaluate github code reviews.</li>
              <li>To evaluate project scopes and email estimation blueprints.</li>
              <li>To deliver newsletters, placement updates, and service announcements.</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-display font-bold text-white">3. Information Sharing</h3>
            <p>
              We do not sell, rent, or trade student records or client lead files to third parties. We share details only with compliant sub-processors:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>Payment gateways (Razorpay, Stripe) to process transaction orders.</li>
              <li>Cloud infrastructures (Vercel, AWS) to deliver portals.</li>
              <li>Official hiring partners to facilitate referrals (upon your explicit resume consent).</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-display font-bold text-white">4. Cookies Policy</h3>
            <p>
              We utilize cookies to remember your portal sessions and map analytical traffic through Google Analytics. You can adjust your browser properties to disable cookies, though some layout functions might lose state.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-display font-bold text-white">5. Contact and Queries</h3>
            <p>
              For questions, database access requests, or privacy concerns, please email us directly at{" "}
              <a href="mailto:info@codexlab.dev" className="text-primary hover:underline font-bold">
                info@codexlab.dev
              </a>.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
