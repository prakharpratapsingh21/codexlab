import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = {
  title: "Refund & Cancellation Policy",
  description: "Read the Refund & Cancellation Policy of CODEXLAB. Learn about our 7-day refund window, cohort transfers, and service engagement cancellations.",
};

export default function RefundPage() {
  return (
    <div className="py-20 relative min-h-screen bg-dark-bg text-gray-300">
      <Container className="pt-10 max-w-4xl text-left leading-relaxed">
        <SectionHeading
          title="Refund & Cancellation Policy"
          subtitle="Last updated: July 06, 2026"
        />

        <div className="flex flex-col gap-8 mt-12 text-sm md:text-base border-t border-glass-border/30 pt-8">
          <p>
            At CODEXLAB, we want you to enroll with confidence. This policy explains how refunds and cancellations
            are handled across our courses, live bootcamps, and software development service engagements.
          </p>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-display font-bold text-white">1. Courses & Bootcamps — 7-Day Refund Window</h3>
            <p>
              You may request a full refund within 7 calendar days of your original enrollment date, provided you
              have not completed more than 20% of the course curriculum or attended more than one live cohort session.
              Refund requests raised after this window, or after exceeding the usage threshold, will not be eligible
              for a monetary refund.
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>Refunds are processed to the original payment method within 7–10 business days of approval.</li>
              <li>EMI or No-Cost EMI enrollments will have pending installments cancelled once a refund is approved; no further charges will be levied.</li>
              <li>One-time processing and platform convenience fees, where explicitly disclosed at checkout, are non-refundable.</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-display font-bold text-white">2. Cohort Transfers & Rescheduling</h3>
            <p>
              If you are unable to continue a live bootcamp cohort, you may request a one-time transfer to a future
              cohort of the same or a comparable program, free of charge, provided the request is made at least
              48 hours before the next scheduled live session. Transfers are subject to seat availability.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-display font-bold text-white">3. Non-Refundable Circumstances</h3>
            <p>
              Refunds will not be issued in the following cases:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>Account suspension resulting from a violation of our Terms of Use, including credential sharing or unauthorized redistribution of course material.</li>
              <li>Enrollment fees for cohorts that have already concluded.</li>
              <li>Change of mind after the 7-day window has elapsed and substantial course content has been accessed.</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-display font-bold text-white">4. Development Services Engagements</h3>
            <p>
              Custom software development, consulting, and project-based engagements are governed by the payment
              milestones and cancellation clauses defined in the Statement of Work (SOW) or Service Level Agreement
              (SLA) signed between CODEXLAB and the client. Generally, deposits paid to reserve engineering
              capacity are non-refundable once development resources have been allocated, while unbilled future
              milestones may be cancelled with 14 days&apos; written notice.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-display font-bold text-white">5. How to Request a Refund or Cancellation</h3>
            <p>
              To initiate a refund, cohort transfer, or service cancellation, please write to our admissions or
              projects team using the contact details on our Contact page, including your registered email address
              and order/enrollment reference. Approved refunds are always credited back to the original payment
              source — we do not process refunds via cash or third-party accounts.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-display font-bold text-white">6. Policy Changes</h3>
            <p>
              CODEXLAB reserves the right to update this Refund & Cancellation Policy at any time. Continued use of
              our courses, bootcamps, or services after a policy update constitutes acceptance of the revised terms.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
