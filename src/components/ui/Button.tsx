import React from "react";
import { motion } from "framer-motion";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ children, ...props }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.015, y: -1 }}
      whileTap={{ scale: 0.985 }}
      {...(props as any)}
      className="w-full bg-jgu-red hover:bg-red-800 text-white font-extrabold text-xs tracking-widest uppercase py-4 rounded-xl shadow-lg shadow-jgu-red/10 transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer"
    >
      {children}
    </motion.button>
  );
};
