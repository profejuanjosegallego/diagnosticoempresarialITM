import { useState, useRef, useEffect, useCallback } from "react";

export default function Tooltip({ text, children }) {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState("top");
  const [align, setAlign] = useState("center");
  const triggerRef = useRef(null);
  const tooltipRef = useRef(null);

  useEffect(() => {
    if (visible && triggerRef.current && tooltipRef.current) {
      const triggerRect = triggerRef.current.getBoundingClientRect();
      const tooltipRect = tooltipRef.current.getBoundingClientRect();

      // Vertical: if tooltip would overflow top, show below
      if (triggerRect.top - tooltipRect.height - 12 < 0) {
        setPosition("bottom");
      } else {
        setPosition("top");
      }

      // Horizontal: prevent overflow on left/right edges
      const tooltipHalfWidth = tooltipRect.width / 2;
      const triggerCenter = triggerRect.left + triggerRect.width / 2;

      if (triggerCenter - tooltipHalfWidth < 8) {
        setAlign("left");
      } else if (triggerCenter + tooltipHalfWidth > window.innerWidth - 8) {
        setAlign("right");
      } else {
        setAlign("center");
      }
    }
  }, [visible]);

  // Close tooltip when clicking outside (for mobile)
  useEffect(() => {
    if (!visible) return;
    const handleOutside = (e) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(e.target)
      ) {
        setVisible(false);
      }
    };
    document.addEventListener("pointerdown", handleOutside);
    return () => document.removeEventListener("pointerdown", handleOutside);
  }, [visible]);

  const toggle = useCallback(() => setVisible((v) => !v), []);

  const alignClass =
    align === "left"
      ? "left-0"
      : align === "right"
        ? "right-0"
        : "left-1/2 -translate-x-1/2";

  const arrowAlignClass =
    align === "left"
      ? "left-3"
      : align === "right"
        ? "right-3"
        : "left-1/2 -translate-x-1/2";

  return (
    <div
      className="relative inline-block"
      ref={triggerRef}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onClick={toggle}
    >
      {children}

      <div
        ref={tooltipRef}
        role="tooltip"
        className={`
          absolute z-50
          w-64 sm:w-72 max-w-[85vw] px-4 py-3
          bg-itm-blue text-white text-xs leading-relaxed
          rounded-lg shadow-lg
          transition-all duration-200
          ${visible ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}
          ${position === "top" ? "bottom-full mb-3" : "top-full mt-3"}
          ${alignClass}
        `}
      >
        {text}
        {/* Arrow */}
        <span
          className={`
            absolute
            w-0 h-0
            border-x-[6px] border-x-transparent
            ${arrowAlignClass}
            ${position === "top"
              ? "top-full border-t-[6px] border-t-itm-blue"
              : "bottom-full border-b-[6px] border-b-itm-blue"
            }
          `}
        />
      </div>
    </div>
  );
}
