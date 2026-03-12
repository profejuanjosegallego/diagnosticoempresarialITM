const variants = {
  info: "bg-itm-blue/5 border-itm-blue/20 text-itm-blue",
  warning: "bg-amber-50 border-amber-200 text-amber-800",
  error: "bg-red-50 border-red-200 text-red-800",
  success: "bg-emerald-50 border-emerald-200 text-emerald-800",
};

export default function Alert({ children, variant = "info", className = "" }) {
  return (
    <div
      role="alert"
      className={`rounded-card border p-5 text-sm leading-relaxed animate-fade-in ${variants[variant]} ${className}`}
    >
      {children}
    </div>
  );
}
