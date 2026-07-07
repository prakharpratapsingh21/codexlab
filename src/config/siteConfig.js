// Company configuration starts here
export const siteConfig = {
  companyName: "CODEXLAB",
  logoText: "CODEXLAB",
  description: "Accelerate your engineering career. CODEXLAB provides industry-grade professional courses, live developer bootcamps, and elite software development services.",
  
  contact: {
    phone: "+91 98765 43210",
    phoneDisplay: "+91 98765 43210",
    email: "info@codexlab.dev",
    admissionsEmail: "admissions@codexlab.dev",
    servicesEmail: "projects@codexlab.dev",
    address: "Level 4, Tech Park Alpha, Sector 62, Noida, UP - 201301",
    googleMapsLink: "https://maps.google.com"
  },

  socials: {
    linkedin: "https://linkedin.com/company/codexlab",
    twitter: "https://twitter.com/codexlab",
    github: "https://github.com/codexlab",
    youtube: "https://youtube.com/c/codexlab",
    instagram: "https://instagram.com/codexlab"
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "Courses", href: "/courses" },
    { label: "Bootcamps", href: "/bootcamps" },
    { label: "Development Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" }
  ],

  footer: {
    quickLinks: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Refund Policy", href: "/refund" }
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Refund & Cancellation", href: "/refund" }
    ]
  },

  theme: {
    colors: {
      primary: "#FF6B00",     // Premium Orange
      primaryDark: "#E05E00",
      accent: "#FF9F00",      // Amber Accent
      darkBg: "#0B0F19",       // Deep Midnight Blue
      cardBg: "rgba(17, 24, 39, 0.7)", // Glassmorphic Card
      textColor: "#F3F4F6",    // Light Gray text
      textMuted: "#9CA3AF"     // Muted Gray text
    }
  },

  ctas: {
    counselling: "Book Free Counselling",
    explore: "Explore Programs",
    project: "Discuss Project",
    callback: "Request Callback"
  },

  seoDefaults: {
    title: "CODEXLAB | Elite Software Engineering Bootcamps & Development Services",
    description: "Learn from top developers and scale your startup with elite custom software development services. Start your coding journey today.",
    url: "https://codexlab.dev",
    keywords: ["Coding Bootcamp", "Full-Stack Development", "Software Engineering Courses", "UI/UX Design Services", "Web Development", "Mobile App Development", "DevOps Consulting"],
    ogImage: "/images/og-image.jpg"
  }
};
