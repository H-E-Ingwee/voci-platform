import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef, useState, useEffect } from "react";
import { Check, AlertCircle } from "lucide-react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  success?: boolean;
  helperText?: string;
  label?: string;
  showValidation?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ 
    className, 
    error, 
    success, 
    helperText, 
    label, 
    showValidation = false,
    onChange,
    value,
    ...props 
  }, ref) => {
    const [isValid, setIsValid] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    useEffect(() => {
      if (showValidation && value) {
        if (props.type === "email") {
          setIsValid(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value)));
        } else if (props.type === "password") {
          setIsValid(String(value).length >= 6);
        } else {
          setIsValid(String(value).length > 0);
        }
      } else {
        setIsValid(false);
      }
    }, [value, showValidation, props.type]);

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-semibold text-[var(--voci-navy)] mb-2">
            {label}
            {props.required && <span className="text-red-600 ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          <input
            ref={ref}
            className={cn(
              "w-full rounded-lg border-2 bg-white px-4 py-3 text-[var(--voci-navy)] placeholder:text-[var(--voci-navy)]/40 transition-all duration-200",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
              error
                ? "border-red-500 focus-visible:ring-red-400"
                : isValid && showValidation
                ? "border-green-500 focus-visible:ring-green-400"
                : "border-[var(--voci-navy)]/20 focus-visible:ring-[var(--voci-blue)]",
              error && isFocused && "animate-shake",
              className
            )}
            onChange={(e) => {
              onChange?.(e);
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...props}
          />
          
          {/* Validation icons */}
          {showValidation && (
            <>
              {isValid && !error && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500 animate-slide-up">
                  <Check size={20} strokeWidth={3} />
                </div>
              )}
              {error && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500">
                  <AlertCircle size={20} />
                </div>
              )}
            </>
          )}
        </div>
        
        {/* Helper or error text */}
        {(helperText || error) && (
          <p className={cn(
            "text-xs mt-1.5 transition-colors",
            error ? "text-red-600" : "text-[var(--voci-navy)]/60"
          )}>
            {error || helperText}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";
