import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import ContactForm from "@/components/forms/ContactForm";
import { siteConfig } from "@/config/siteConfig";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with CODEXLAB. Submit enquiries, schedule admissions calls, or discuss enterprise custom software contracts.",
};

export default function ContactPage() {
  const contactMethods = [
    {
      icon: <FaPhoneAlt size={16} />,
      title: "Talk to Admissions",
      detail: siteConfig.contact.phoneDisplay,
      href: `tel:${siteConfig.contact.phone}`,
      label: "Call Now"
    },
    {
      icon: <FaEnvelope size={16} />,
      title: "General Enquiries",
      detail: siteConfig.contact.email,
      href: `mailto:${siteConfig.contact.email}`,
      label: "Email Us"
    },
    {
      icon: <FaMapMarkerAlt size={16} />,
      title: "Visit Our Campus",
      detail: siteConfig.contact.address,
      href: siteConfig.contact.googleMapsLink,
      label: "Open Maps"
    }
  ];

  return (
    <div className="py-20 relative min-h-screen">
      {/* Background glow decorators */}
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] glow-accent opacity-10 rounded-full blur-3xl pointer-events-none" />

      <Container className="pt-10">
        <SectionHeading
          badge="Contact"
          title="Connect with Our Teams"
          subtitle="Have questions about our curriculums, live classes, corporate pricing, or custom engineering services? Reach out and we'll reply within 4 hours."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-start">
          
          {/* Left Info Panel */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            
            {/* Info cards */}
            <div className="flex flex-col gap-5">
              {contactMethods.map((method, idx) => (
                <div key={idx} className="glass-panel border border-glass-border p-6 rounded-2xl flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                    {method.icon}
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-white font-display font-bold text-sm uppercase tracking-wide mb-1">{method.title}</h4>
                    <p className="text-gray-300 text-sm leading-relaxed mb-3">{method.detail}</p>
                    <a
                      href={method.href}
                      target={method.href.startsWith("http") ? "_blank" : undefined}
                      rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-xs text-primary font-bold hover:text-accent transition-colors uppercase tracking-wider"
                    >
                      {method.label} &rarr;
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Office timing indicator */}
            <div className="glass-panel border border-glass-border p-6 rounded-2xl flex gap-4 items-center">
              <FaClock size={16} className="text-gray-500 shrink-0" />
              <div className="text-sm">
                <span className="text-white font-semibold">Support Operations Hours:</span>
                <p className="text-gray-400 mt-0.5">Monday to Saturday: 10:00 AM - 7:00 PM IST</p>
              </div>
            </div>

          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 w-full">
            <div className="glass-panel border border-glass-border/80 bg-[#0A0D16]/95 p-8 rounded-2xl shadow-xl">
              <h3 className="text-xl font-display font-bold text-white mb-2">Send a Message</h3>
              <p className="text-xs text-gray-400 mb-6">Complete details and our team will get in touch shortly.</p>
              <ContactForm />
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
}
