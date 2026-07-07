"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { submitCounselling } from "@/lib/api";
import Button from "../ui/Button";

const programOptions = [
  { value: "general", label: "General Career Counselling" },
  { value: "full-stack-web-development", label: "Full-Stack Web Development Bootcamp" },
  { value: "advanced-data-science-ai", label: "Advanced Data Science & AI Course" },
  { value: "ui-ux-design-specialization", label: "UI/UX Design Specialization" },
  { value: "cyber-security-ethical-hacking", label: "Cyber Security & Ethical Hacking" },
  { value: "cloud-devops-engineering", label: "Cloud & DevOps Engineering" },
  { value: "mobile-app-development-react-native", label: "Mobile App Development" },
  { value: "blockchain-smart-contracts", label: "Blockchain & Smart Contracts" },
  { value: "generative-ai-engineering", label: "Generative AI Engineering" }
];

export default function CounsellingForm({ onSuccess }) {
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
      program: "general",
      message: ""
    }
  });

  const onSubmit = async (data) => {
    setSubmitStatus("loading");
    setErrorMessage("");
    try {
      const res = await submitCounselling(data);
      if (res.success) {
        setSubmitStatus("success");
        reset();
        if (onSuccess) {
          setTimeout(() => {
            onSuccess();
          }, 2000);
        }
      } else {
        throw new Error(res.message || "Failed to submit request.");
      }
    } catch (err) {
      console.error(err);
      setSubmitStatus("error");
      setErrorMessage(err.message || "Something went wrong. Please try again.");
    }
  };

  if (submitStatus === "success") {
    return (
      <div className="text-center py-6 flex flex-col items-center gap-4">
        <FaCheckCircle className="text-green-400 animate-bounce" size={44} />
        <h4 className="text-lg font-display font-bold text-white">Counselling Booked!</h4>
        <p className="text-gray-400 text-sm max-w-xs">
          Your free career counselling session has been scheduled. One of our senior mentors will call you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 w-full text-left">
      {submitStatus === "error" && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-xl flex items-center gap-3 text-xs">
          <FaExclamationCircle className="shrink-0" size={14} />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Name */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="counsel-name" className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
          Name
        </label>
        <input
          id="counsel-name"
          type="text"
          placeholder="Enter your name"
          className={`form-input py-2 px-3.5 text-sm ${errors.name ? "border-red-500/50" : ""}`}
          {...register("name", { required: "Name is required" })}
        />
        {errors.name && <span className="text-xs text-red-400 mt-0.5">{errors.name.message}</span>}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="counsel-email" className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
          Email
        </label>
        <input
          id="counsel-email"
          type="email"
          placeholder="yourname@domain.com"
          className={`form-input py-2 px-3.5 text-sm ${errors.email ? "border-red-500/50" : ""}`}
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

      {/* Phone */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="counsel-phone" className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
          Phone
        </label>
        <input
          id="counsel-phone"
          type="tel"
          placeholder="+91 98765 43210"
          className={`form-input py-2 px-3.5 text-sm ${errors.phone ? "border-red-500/50" : ""}`}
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

      {/* Program Dropdown */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="counsel-program" className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
          Preferred Program
        </label>
        <select
          id="counsel-program"
          className="form-input py-2 px-3.5 text-sm cursor-pointer appearance-none bg-dark-bg"
          {...register("program")}
        >
          {programOptions.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-[#0B0F19]">
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="counsel-message" className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
          How can we guide you?
        </label>
        <textarea
          id="counsel-message"
          rows={3}
          placeholder="Optional notes about your career background..."
          className="form-input py-2 px-3.5 text-sm resize-none"
          {...register("message")}
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        disabled={submitStatus === "loading"}
        loading={submitStatus === "loading"}
        className="w-full mt-2"
      >
        Book Free Session
      </Button>
    </form>
  );
}
