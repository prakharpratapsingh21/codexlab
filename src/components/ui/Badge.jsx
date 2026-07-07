export default function Badge({
  children,
  variant = "primary", // primary, success, warning, danger, glass, outline
  className = ""
}) {
  const baseStyles = "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase border";

  const variants = {
    primary: "bg-primary/10 text-primary border-primary/20",
    success: "bg-green-500/10 text-green-400 border-green-500/25",
    warning: "bg-amber-500/10 text-amber-400 border-amber-500/25",
    danger: "bg-red-500/10 text-red-400 border-red-500/25",
    glass: "bg-white/5 text-gray-300 border-white/10",
    outline: "bg-transparent text-gray-400 border-glass-border hover:border-gray-500 transition-colors"
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
