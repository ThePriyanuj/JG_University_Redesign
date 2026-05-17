import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Input: React.FC<InputProps> = ({ label, ...props }) => {
  return (
    <div className="flex flex-col gap-2 w-full text-left">
      <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">
        {label}
      </label>
      <input
        {...props}
        className="w-full bg-neutral-50/50 border border-neutral-200/80 focus:border-[#A01F24] focus:bg-white text-xs px-4 py-3.5 rounded-xl outline-none transition-all duration-300 text-gray-800 placeholder-gray-400 font-medium"
      />
    </div>
  );
};
