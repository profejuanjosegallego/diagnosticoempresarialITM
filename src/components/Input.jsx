import { forwardRef } from "react";

const Input = forwardRef(function Input({ label, id, error, className = "", ...props }, ref) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-itm-blue mb-1.5">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={id}
        className={`w-full rounded-input border px-3 py-2.5 text-sm text-itm-blue bg-white transition-all duration-200
          placeholder:text-itm-gray-dark/50
          focus:border-itm-blue focus:ring-2 focus:ring-itm-blue/20 focus:outline-none
          ${error ? "border-red-400" : "border-gray-300"}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
});

export default Input;
