import React from "react";

export const Input = React.forwardRef(function Input({ className = "", ...props }, ref) {
  return (
    <input
      ref={ref}
      className={`h-10 w-full rounded-xl border border-border bg-card px-3 text-foreground shadow-sm outline-none transition focus-visible:border-primary/40 focus-visible:shadow-md focus-visible:shadow-primary/10 ${className}`}
      {...props}
    />
  );
});

export default Input;
