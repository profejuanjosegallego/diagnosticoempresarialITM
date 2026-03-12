export default function Button({ children, variant = "primary", className = "", ...props }) {
  const base = "inline-flex items-center justify-center gap-2 font-semibold rounded-btn px-6 py-2.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";

  const variants = {
    primary: "bg-itm-blue text-white hover:bg-itm-blue-light active:scale-[0.98] shadow-btn focus-visible:outline-itm-orange",
    secondary: "bg-white text-itm-blue border-2 border-itm-blue hover:bg-itm-blue hover:text-white active:scale-[0.98]",
    outline: "bg-transparent text-white border border-white/60 hover:bg-white/10 active:scale-[0.98]",
    danger: "bg-red-600 text-white hover:bg-red-700 active:scale-[0.98]",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
