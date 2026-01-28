// src/components/form/input/InputField.tsx
import { forwardRef, InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", ...props }, ref) => {
    return (
      <input
        ref={ref}               // ✅ required for RHF
        {...props}              // ✅ forwards onChange, onBlur, name
        className={`
          w-full
          h-11
          px-4
          text-sm
          border
          border-gray-300
          rounded-lg
          text-gray-900
          placeholder-gray-400
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
          focus:border-blue-500
          transition
          ${className}
        `}
      />
    );
  }
);

Input.displayName = "Input";
export default Input;
