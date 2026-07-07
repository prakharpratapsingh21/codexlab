// Loader Component
export function Loader({ fullPage = false, size = "md" }) {
  const sizes = {
    sm: "w-6 h-6 border-2",
    md: "w-10 h-10 border-3",
    lg: "w-16 h-16 border-4"
  };

  const spinner = (
    <div className={`relative flex items-center justify-center`}>
      <div className={`${sizes[size]} border-white/10 rounded-full animate-spin border-t-primary`} />
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 bg-dark-bg z-50 flex flex-col items-center justify-center gap-4">
        {spinner}
        <span className="text-sm font-semibold tracking-widest text-primary uppercase animate-pulse">
          CODEXLAB
        </span>
      </div>
    );
  }

  return spinner;
}

// Skeleton Component
export function Skeleton({ variant = "rect", className = "" }) {
  const baseStyles = "bg-gray-800/40 animate-pulse border border-glass-border/20";
  
  const variants = {
    rect: "rounded-2xl",
    circle: "rounded-full",
    text: "rounded-lg h-4 w-full"
  };

  return <div className={`${baseStyles} ${variants[variant]} ${className}`} />;
}
