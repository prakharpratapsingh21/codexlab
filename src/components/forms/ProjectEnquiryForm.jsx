"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { submitProjectEnquiry } from "@/lib/api";
import Button from "../ui/Button";

const serviceOptions = [
  { value: "web-development", label: "Web Development" },
  { value: "app-development", label: "Mobile App Development" },
  { value: "ui-ux-design", label: "UI / UX Design" },
  { value: "cloud-devops", label: "Cloud & DevOps Operations" },
  { value: "custom-software", label: "Custom Software Solutions" },
  { value: "consulting", label: "Enterprise IT Consulting" }
];

const budgetOptions = [
  { value: "under-5k", label: "Under ₹5,00,000" },
  { value: "5k-15k", label: "₹5,00,000 - ₹15,00,000" },
  { value: "15k-50k", label: "₹15,00,000 - ₹50,00,000" },
  { value: "above-50k", label: "Above ₹50,00,000" }
];

export default function ProjectEnquiryForm() {
  const [submitStatus, setSubmitStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "web-development",
      budget: "5k-15k",
      message: ""
    }
  });

  const onSubmit = async (data) => {
    setSubmitStatus("loading");
    setErrorMessage("");
    try {
      const res = await submitProjectEnquiry(data);
      if (res.success) {
        setSubmitStatus("success");
        reset();
      } else {
        throw new Error(res.message || "Failed to submit enquiry.");
      }
    } catch (err) {
      console.error(err);
      setSubmitStatus("error");
      setErrorMessage(err.message || "Something went wrong. Please try again.");
    }
  };

  if (submitStatus === "success") {
    return (
      <div className="glass-panel border border-green-500/30 p-8 rounded-2xl flex flex-col items-center text-center gap-4">
        <FaCheckCircle className="text-green-400" size={48} />
        <h4 className="text-xl font-display font-bold text-white">Enquiry Submitted!</h4>
        <p className="text-gray-400 text-sm max-w-sm">
          Your project enquiry has been registered. Our solution architects will review your requirements and reach out within 4 hours with an initial estimation.
        </p>
        <Button variant="outline" size="sm" onClick={() => setSubmitStatus("idle")} className="mt-2">
          Submit another request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 w-full text-left">
      {submitStatus === "error" && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl flex items-center gap-3 text-sm">
          <FaExclamationCircle className="shrink-0" size={16} />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Grid for Name & Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="project-name" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Your Name
          </label>
          <input
            id="project-name"
            type="text"
            placeholder="John Doe"
            className={`form-input ${errors.name ? "border-red-500/50" : ""}`}
            {...register("name", { required: "Name is required" })}
          />
          {errors.name && <span className="text-xs text-red-400 mt-0.5">{errors.name.message}</span>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="project-email" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Email Address
          </label>
          <input
            id="project-email"
            type="email"
            placeholder="john@company.com"
            className={`form-input ${errors.email ? "border-red-500/50" : ""}`}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email"
              }
            })}
          />
          {errors.email && <span className="text-xs text-red-400 mt-0.5">{errors.email.message}</span>}
        </div>
      </div>

      {/* Grid for Phone & Service Type */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="project-phone" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Phone Number
          </label>
          <input
            id="project-phone"
            type="tel"
            placeholder="+91 98765 43210"
            className={`form-input ${errors.phone ? "border-red-500/50" : ""}`}
            {...register("phone", {
              required: "Phone is required",
              pattern: {
                value: /^\+?[0-9\s-]{10,15}$/,
                message: "Invalid phone number"
              }
            })}
          />
          {errors.phone && <span className="text-xs text-red-400 mt-0.5">{errors.phone.message}</span>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="project-service" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Service Required
          </label>
          <select
            id="project-service"
            className="form-input cursor-pointer bg-dark-bg"
            {...register("service")}
          >
            {serviceOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-[#0B0F19]">
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Budget Selector */}
      <div className="flex flex-col gap-2">
        <label htmlFor="project-budget" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Estimated Project Budget
        </label>
        <select
          id="project-budget"
          className="form-input cursor-pointer bg-dark-bg"
          {...register("budget")}
        >
          {budgetOptions.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-[#0B0F19]">
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Requirements description */}
      <div className="flex flex-col gap-2">
        <label htmlFor="project-message" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Project Requirements & Scope
        </label>
        <textarea
          id="project-message"
          rows={5}
          placeholder="Briefly describe what you are looking to build (e.g. features, tech stack preferences, deadlines)..."
          className={`form-input resize-none ${errors.message ? "border-red-500/50" : ""}`}
          {...register("message", { required: "Project description is required" })}
        />
        {errors.message && <span className="text-xs text-red-400 mt-0.5">{errors.message.message}</span>}
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        disabled={submitStatus === "loading"}
        loading={submitStatus === "loading"}
        className="w-full mt-2"
      >
        Submit Project Request
      </Button>
    </form>
  );
}
