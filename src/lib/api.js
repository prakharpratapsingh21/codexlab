// API helper starts here
import { GOOGLE_SCRIPT_URL } from "@/config/googleConfig";
import { fetchSheetData } from "./googleSheets";
import { customFetch } from "@/utils/fetcher";
import {
  dummyCourses,
  dummyBootcamps,
  dummyServices,
  dummyTestimonials,
  dummyFAQs,
  dummyGallery,
  dummyStats
} from "@/data/dummyData";

// Helper to parse comma-separated strings or JSON strings in Sheets to arrays
const parseArray = (val) => {
  if (!val) return [];
  if (typeof val !== "string") return val;
  if (val.startsWith("[") && val.endsWith("]")) {
    try {
      return JSON.parse(val);
    } catch {
      // fallback to comma separation if JSON parse fails
    }
  }
  return val.split(",").map(item => item.trim()).filter(Boolean);
};

// Helper to parse JSON string in sheet to object
const parseJson = (val, fallback) => {
  if (!val) return fallback;
  if (typeof val !== "string") return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
};

/**
 * Fetch all courses
 */
export async function fetchCourses() {
  const data = await fetchSheetData("Courses");
  if (!data) return dummyCourses;

  return data.map(item => ({
    ...item,
    rating: parseFloat(item.rating) || 5.0,
    reviewsCount: parseInt(item.reviewsCount) || 0,
    enrolledCount: parseInt(item.enrolledCount) || 0,
    highlights: parseArray(item.highlights),
    outcomes: parseArray(item.outcomes),
    curriculum: parseJson(item.curriculum, []),
    instructor: parseJson(item.instructor, { name: item.instructorName || "", role: item.instructorRole || "", avatar: item.instructorAvatar || "", bio: "" }),
    tools: parseArray(item.tools),
    projects: parseJson(item.projects, []),
    faqs: parseJson(item.faqs, [])
  }));
}

/**
 * Fetch a single course by slug
 */
export async function fetchCourseBySlug(slug) {
  const courses = await fetchCourses();
  return courses.find(c => c.slug === slug) || null;
}

/**
 * Fetch all bootcamps
 */
export async function fetchBootcamps() {
  const data = await fetchSheetData("Bootcamps");
  if (!data) return dummyBootcamps;

  return data.map(item => ({
    ...item,
    live: String(item.live).toLowerCase() === "true",
    syllabus: parseArray(item.syllabus),
    tools: parseArray(item.tools)
  }));
}

/**
 * Fetch a single bootcamp by slug
 */
export async function fetchBootcampBySlug(slug) {
  const bootcamps = await fetchBootcamps();
  return bootcamps.find(b => b.slug === slug) || null;
}

/**
 * Fetch development services
 */
export async function fetchServices() {
  const data = await fetchSheetData("Services");
  if (!data) return dummyServices;

  return data.map(item => ({
    ...item,
    features: parseArray(item.features),
    process: parseArray(item.process)
  }));
}

/**
 * Fetch a single service by slug
 */
export async function fetchServiceBySlug(slug) {
  const services = await fetchServices();
  return services.find(s => s.slug === slug) || null;
}

/**
 * Fetch student testimonials
 */
export async function fetchTestimonials() {
  const data = await fetchSheetData("Testimonials");
  if (!data) return dummyTestimonials;

  return data.map(item => ({
    ...item,
    rating: parseInt(item.rating) || 5
  }));
}

/**
 * Fetch FAQ list
 */
export async function fetchFAQs() {
  const data = await fetchSheetData("FAQs");
  return data || dummyFAQs;
}

/**
 * Fetch gallery images
 */
export async function fetchGallery() {
  const data = await fetchSheetData("Gallery");
  return data || dummyGallery;
}

/**
 * Fetch statistics
 */
export async function fetchStats() {
  const data = await fetchSheetData("Statistics");
  if (!data) return dummyStats;

  return data.map(item => ({
    ...item,
    numericValue: parseFloat(item.numericValue) || 0
  }));
}

/**
 * Generic form submit handler
 */
async function submitToGoogleScript(formType, payload) {
  const bodyData = {
    formType,
    timestamp: new Date().toISOString(),
    ...payload
  };

  // Replace this URL after deploying Apps Script
  if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL === "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL") {
    console.warn(`[CODEXLAB Form] Google Apps Script URL not configured. Simulating submission for: ${formType}`);
    // Simulate network latency
    await new Promise(resolve => setTimeout(resolve, 1500));
    return { success: true, message: "Mock submission successful" };
  }

  try {
    const response = await customFetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(bodyData)
    });
    return await response.json();
  } catch (error) {
    console.error(`Form submission failed for ${formType}:`, error);
    throw new Error("Unable to submit form. Please try again later.");
  }
}

/**
 * Contact Us Form Submission
 */
export async function submitContact(data) {
  return submitToGoogleScript("contact", data);
}

/**
 * Counselling Form Submission
 */
export async function submitCounselling(data) {
  return submitToGoogleScript("counselling", data);
}

/**
 * Project Enquiry Form Submission
 */
export async function submitProjectEnquiry(data) {
  return submitToGoogleScript("project", data);
}
