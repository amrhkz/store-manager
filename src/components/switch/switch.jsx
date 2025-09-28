import React, { useState } from "react";

function Switch({ label, defaultChecked = false, onChange }) {
  const [checked, setChecked] = useState(defaultChecked);
  const handleToggle = () => {
    setChecked(!checked);
    if (onChange) onChange(!checked);
  };

  return (
    <label className="flex items-center cursor-pointer select-none gap-4">
      <div className="relative">
        <input
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={handleToggle}
        />
        <div
          className="w-12 h-6 bg-gray-300 rounded-full shadow-inner transition-colors duration-300"
          style={{ backgroundColor: checked ? "#4ade80" : "#d1d5db" }}
        />
        <div
          className={`dot absolute left-0 top-0 w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300`}
          style={{ transform: checked ? "translateX(100%)" : "translateX(0)" }}
        />
      </div>
      <span className="ml-3 text-gray-700">{label}</span>
    </label>
  );
}

export default Switch;
