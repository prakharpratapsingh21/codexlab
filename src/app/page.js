import {
  fetchCourses,
  fetchBootcamps,
  fetchServices,
  fetchTestimonials,
  fetchGallery,
  fetchFAQs,
  fetchStats
} from "@/lib/api";

import Hero from "@/components/home/Hero";
import UnderHeroCarousel from "@/components/home/UnderHeroCarousel";
import Highlights from "@/components/home/Highlights";
import FeaturedCourses from "@/components/home/FeaturedCourses";
import BootcampsSection from "@/components/home/BootcampsSection";
import GallerySection from "@/components/home/GallerySection";
import ServicesSection from "@/components/home/ServicesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FinalCTA from "@/components/home/FinalCTA";
import FAQSection from "@/components/home/FAQSection";

export const revalidate = 3600; // Revalidate cache hourly

export default async function Home() {
  // Fetch all CMS data in parallel on the server
  const [
    courses,
    bootcamps,
    services,
    testimonials,
    gallery,
    faqs,
    stats
  ] = await Promise.all([
    fetchCourses(),
    fetchBootcamps(),
    fetchServices(),
    fetchTestimonials(),
    fetchGallery(),
    fetchFAQs(),
    fetchStats()
  ]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero section landing */}
      <Hero />
      
      {/* Under Hero Autoplay Marquee */}
      <UnderHeroCarousel />

      {/* Stats Counter Section */}
      <Highlights stats={stats} />

      {/* Course Card Grid Section */}
      <FeaturedCourses courses={courses} />

      {/* Bootcamp Cohorts Carousel */}
      <BootcampsSection bootcamps={bootcamps} />

      {/* Gallery masonry photo section */}
      <GallerySection items={gallery} />

      {/* Software Services cards */}
      <ServicesSection services={services} />

      {/* Slider of student reviews */}
      <TestimonialsSection testimonials={testimonials} />

      {/* Big conversion box */}
      <FinalCTA />

      {/* General accordion FAQs */}
      <FAQSection faqs={faqs} />
    </div>
  );
}
