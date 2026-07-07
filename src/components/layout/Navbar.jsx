"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FaPhoneAlt, FaBars } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
import { siteConfig } from "@/config/siteConfig";
import Modal from "../ui/Modal";
import CounsellingForm from "../forms/CounsellingForm";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-dark-bg/85 backdrop-blur-md border-b border-glass-border py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl font-display font-extrabold tracking-wider bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
              {siteConfig.logoText}
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {siteConfig.navigation.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-sm font-medium tracking-wide transition-colors duration-300 relative py-1 ${
                    isActive ? "text-primary" : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-5">
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300"
            >
              {siteConfig.ctas.callback}
            </button>
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="flex items-center gap-2 bg-gradient-to-r from-primary to-accent hover:from-primary-dark hover:to-primary text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-primary/15 transition-all duration-300 hover:-translate-y-0.5"
            >
              <FaPhoneAlt size={12} />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile Hamburguer */}
          <div className="flex lg:hidden items-center gap-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-xs font-semibold text-primary hover:text-accent transition-colors"
            >
              Callback
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-300 hover:text-white transition-colors p-1"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <FaXmark size={24} /> : <FaBars size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 h-full w-4/5 max-w-xs bg-dark-bg/95 backdrop-blur-xl border-l border-glass-border p-8 flex flex-col justify-between"
            >
              <div className="flex flex-col gap-10">
                <div className="flex items-center justify-between border-b border-glass-border pb-4">
                  <span className="text-xl font-display font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {siteConfig.companyName}
                  </span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <FaXmark size={22} />
                  </button>
                </div>

                <nav className="flex flex-col gap-6">
                  {siteConfig.navigation.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.label}
                        href={link.href}
                        className={`text-lg font-medium transition-colors ${
                          isActive ? "text-primary" : "text-gray-300 hover:text-white"
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="flex flex-col gap-4 border-t border-glass-border pt-6">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsModalOpen(true);
                  }}
                  className="w-full text-center py-3 border border-glass-border rounded-xl text-sm font-medium text-gray-300 hover:text-white transition-colors"
                >
                  {siteConfig.ctas.callback}
                </button>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-accent text-white text-sm font-semibold py-3 rounded-xl shadow-lg"
                >
                  <FaPhoneAlt size={12} />
                  <span>Call Now</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Request Callback Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Request a Callback">
        <p className="text-sm text-gray-400 mb-6 -mt-2">
          Fill in your details below and our academic advisors will reach out to you within 2 hours.
        </p>
        <CounsellingForm onSuccess={() => setIsModalOpen(false)} />
      </Modal>
    </>
  );
}
