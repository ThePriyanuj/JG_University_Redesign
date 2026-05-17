import React from "react";
import { ChevronDown } from "lucide-react";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
}

export const Select: React.FC<SelectProps> = ({ label, options, ...props }) => {
  return (
    <div className="flex flex-col gap-2 w-full text-left relative">
      <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">
        {label}
      </label>
      <div className="relative">
        <select
          {...props}
          className="w-full bg-neutral-50/50 border border-neutral-200/80 focus:border-[#A01F24] focus:bg-white text-xs px-4 py-3.5 pr-10 rounded-xl outline-none transition-all duration-300 text-gray-800 appearance-none font-medium"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="w-4 h-4 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
    </div>
  );
};
