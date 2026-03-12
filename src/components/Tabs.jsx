import { useState } from "react";

export default function Tabs({ tabs, defaultTab = 0 }) {
  const [active, setActive] = useState(defaultTab);

  return (
    <div>
      <div className="flex border-b border-gray-200" role="tablist">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={`px-5 py-3 text-sm font-semibold transition-all duration-200 border-b-2 -mb-px cursor-pointer
              ${active === i
                ? "border-itm-orange text-itm-orange"
                : "border-transparent text-itm-blue/60 hover:text-itm-blue hover:border-gray-300"
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="pt-6 animate-fade-in" role="tabpanel">
        {tabs[active]?.content}
      </div>
    </div>
  );
}
