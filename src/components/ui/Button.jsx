"use client";
import { motion } from "framer-motion";
import { FaSpinner } from "react-icons/fa";

export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary", // primary, secondary, outline, glass, link
  size = "md", // sm, md, lg
  className = "",
  disabled = false,
  loading = false,
  icon,
  iconPosition = "right",
  ...props
}) {
  const baseStyles = "inline-flex items-center justify-center font-medium tracking-wide rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";
  
  const variants = {
    primary: "bg-gradient-to-r from-primary to-accent hover:from-primary-dark hover:to-primary text-white shadow-lg shadow-primary/10 hover:shadow-primary/25 hover:-translate-y-0.5",
    secondary: "bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 hover:border-gray-600 hover:-translate-y-0.5",
    outline: "border border-glass-border hover:border-primary bg-transparent text-gray-300 hover:text-white hover:-translate-y-0.5",
    glass: "glass-panel hover:bg-dark-bg/85 border border-glass-border text-white hover:border-primary/45 hover:-translate-y-0.5",
    link: "bg-transparent text-primary hover:text-accent p-0 hover:underline"
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base"
  };

  const buttonContent = (
    <>
      {loading && <FaSpinner className="animate-spin mr-2" size={14} />}
      {!loading && icon && iconPosition === "left" && <span className="mr-2">{icon}</span>}
      {children}
      {!loading && icon && iconPosition === "right" && <span className="ml-2">{icon}</span>}
    </>
  );

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {buttonContent}
    </motion.button>
  );
}
