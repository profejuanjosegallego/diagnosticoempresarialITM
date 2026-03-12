export default function Card({ children, className = "", hover = false }) {
  return (
    <div
      className={`bg-white rounded-card shadow-card p-6 animate-fade-in
        ${hover ? "transition-shadow duration-300 hover:shadow-card-hover" : ""}
        ${className}`}
    >
      {children}
    </div>
  );
}
