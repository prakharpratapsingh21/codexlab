"use client";
import { useState } from "react";
import Link from "next/link";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaTwitter, FaGithub, FaYoutube, FaInstagram, FaArrowRight } from "react-icons/fa";
import { siteConfig } from "@/config/siteConfig";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle, loading, success, error

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setStatus("success");
    setEmail("");
    setTimeout(() => setStatus("idle"), 4000);
  };

  const getSocialIcon = (key) => {
    switch (key) {
      case "linkedin": return <FaLinkedin size={18} />;
      case "twitter": return <FaTwitter size={18} />;
      case "github": return <FaGithub size={18} />;
      case "youtube": return <FaYoutube size={18} />;
      case "instagram": return <FaInstagram size={18} />;
      default: return null;
    }
  };

  return (
    <footer className="bg-[#06080F] border-t border-glass-border pt-20 pb-10 mt-auto relative overflow-hidden">
      {/* Background glow overlay */}
      <div className="absolute bottom-0 right-0 w-96 h-96 glow-accent opacity-30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-0 w-96 h-96 glow-amber opacity-10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Company Brief & Socials */}
          <div className="flex flex-col gap-6">
            <span className="text-2xl font-display font-extrabold tracking-wider bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {siteConfig.logoText}
            </span>
            <p className="text-gray-400 text-sm leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-3">
              {Object.entries(siteConfig.socials).map(([key, url]) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-dark-bg/60 border border-glass-border flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all duration-300 hover:-translate-y-1"
                  aria-label={`Visit our ${key}`}
                >
                  {getSocialIcon(key)}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links / Programs */}
          <div className="lg:pl-8">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-6">Programs</h4>
            <ul className="flex flex-col gap-4">
              <li>
                <Link href="/courses" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                  Professional Courses
                </Link>
              </li>
              <li>
                <Link href="/bootcamps" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                  Live Bootcamps
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                  Software Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                  About CODEXLAB
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-6">Contact Us</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary mt-1 shrink-0" size={14} />
                <span className="text-gray-400 text-sm leading-relaxed">
                  {siteConfig.contact.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-primary shrink-0" size={14} />
                <a href={`tel:${siteConfig.contact.phone}`} className="text-gray-400 hover:text-white text-sm transition-colors">
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-primary shrink-0" size={14} />
                <a href={`mailto:${siteConfig.contact.email}`} className="text-gray-400 hover:text-white text-sm transition-colors break-all">
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-6">Newsletter</h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Subscribe to get free resources, job alerts, and engineering updates weekly.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full form-input pr-10 text-sm"
                  required
                  disabled={status === "loading"}
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors disabled:opacity-50"
                  aria-label="Subscribe to newsletter"
                >
                  <FaArrowRight size={14} />
                </button>
              </div>
              {status === "success" && (
                <p className="text-xs text-green-400">Thanks for subscribing! Check your inbox soon.</p>
              )}
              {status === "loading" && (
                <p className="text-xs text-gray-400">Submitting...</p>
              )}
            </form>
          </div>

        </div>

        {/* Legal & Copy */}
        <div className="border-t border-glass-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved. Built for professional builders.
          </p>
          <div className="flex gap-6">
            {siteConfig.footer.quickLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
