"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaSpinner, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { submitContact } from "@/lib/api";
import Button from "../ui/Button";

export default function ContactForm() {
  const [submitStatus, setSubmitStatus] = useState("idle"); // idle, loading, success, error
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
      message: ""
    }
  });

  const onSubmit = async (data) => {
    setSubmitStatus("loading");
    setErrorMessage("");
    try {
      const res = await submitContact(data);
      if (res.success) {
        setSubmitStatus("success");
        reset();
      } else {
        throw new Error(res.message || "Something went wrong.");
      }
    } catch (err) {
      console.error(err);
      setSubmitStatus("error");
      setErrorMessage(err.message || "Failed to submit. Please try again.");
    }
  };

  if (submitStatus === "success") {
    return (
      <div className="glass-panel border border-green-500/30 p-8 rounded-2xl flex flex-col items-center text-center gap-4">
        <FaCheckCircle className="text-green-400" size={48} />
        <h4 className="text-xl font-display font-bold text-white">Message Sent Successfully!</h4>
        <p className="text-gray-400 text-sm max-w-sm">
          Thank you for reaching out. Our team will review your message and contact you via email or phone within 24 hours.
        </p>
        <Button variant="outline" size="sm" onClick={() => setSubmitStatus("idle")} className="mt-2">
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 w-full">
      {submitStatus === "error" && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl flex items-center gap-3 text-sm">
          <FaExclamationCircle className="shrink-0" size={16} />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Name Input */}
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Full Name
        </label>
        <input
          id="contact-name"
          type="text"
          placeholder="John Doe"
          className={`form-input ${errors.name ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20" : ""}`}
          {...register("name", { required: "Name is required" })}
        />
        {errors.name && <span className="text-xs text-red-400 mt-0.5">{errors.name.message}</span>}
      </div>

      {/* Email Input */}
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-email" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Email Address
        </label>
        <input
          id="contact-email"
          type="email"
          placeholder="john@example.com"
          className={`form-input ${errors.email ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20" : ""}`}
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address"
            }
          })}
        />
        {errors.email && <span className="text-xs text-red-400 mt-0.5">{errors.email.message}</span>}
      </div>

      {/* Phone Input */}
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-phone" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Phone Number
        </label>
        <input
          id="contact-phone"
          type="tel"
          placeholder="+91 98765 43210"
          className={`form-input ${errors.phone ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20" : ""}`}
          {...register("phone", {
            required: "Phone is required",
            pattern: {
              value: /^\+?[0-9\s-]{10,15}$/,
              message: "Invalid phone number (must be 10-15 digits)"
            }
          })}
        />
        {errors.phone && <span className="text-xs text-red-400 mt-0.5">{errors.phone.message}</span>}
      </div>

      {/* Message Input */}
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder="How can we help you?"
          className={`form-input resize-none ${errors.message ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20" : ""}`}
          {...register("message", { required: "Message is required" })}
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
        Send Message
      </Button>
    </form>
  );
}
