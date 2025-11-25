"use client";
import { useState, useRef, useEffect } from "react";

export default function CustomSelect({ name, list, value, onChange, darkMode = false }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedLabel =
    list.find((i) => i.code === value || i.label === value)?.label || "Select...";

  return (
    <div className="relative w-full" ref={wrapperRef}>
      {/* Label */}
      <label
        className={`absolute left-3 top-0 -translate-y-1/2 px-1 text-xs ${
          darkMode ? "bg-transparent text-white" : "bg-white text-gray-700"
        }`}
      >
        {name}
      </label>

      {/* Input / Select box */}
      <div
        onClick={() => setOpen(!open)}
        className={`border px-4 py-3 rounded-2xl cursor-pointer select-none flex items-center justify-between ${
          darkMode
            ? "bg-gray-800 border-gray-600 text-white"
            : "bg-white border-gray-300 text-gray-900"
        }`}
      >
        <span>{selectedLabel}</span>
        {/* Arrow Icon */}
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${
            open ? "rotate-180" : "rotate-0"
          }`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.188l3.71-3.96a.75.75 0 111.08 1.04l-4.24 4.53a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z" />
        </svg>
      </div>

      {/* Dropdown */}
      {open && (
        <div
          className={`absolute w-full left-0 mt-1 rounded-xl shadow-lg z-20 max-h-60 overflow-y-auto border ${
            darkMode ? "bg-gray-800 border-gray-600 text-white" : "bg-white border-gray-300 text-gray-900"
          }`}
        >
          {list.map((item) => {
            const val =  item.label;
            return (
              <div
                key={item.label}
                onClick={() => {
                  onChange(val);
                  setOpen(false);
                }}
                className={`px-4 py-2 cursor-pointer rounded-md ${
                  darkMode
                    ? value === val
                      ? "bg-gray-700"
                      : "hover:bg-gray-700"
                    : value === val
                    ? "bg-blue-50"
                    : "hover:bg-blue-100"
                }`}
              >
                {item.label}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
