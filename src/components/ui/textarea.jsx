import React from "react";

export const Textarea = React.forwardRef(function Textarea({ className = "", rows = 4, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={`w-full rounded-xl border border-border bg-card p-3 text-foreground shadow-sm outline-none transition focus-visible:border-primary/40 focus-visible:shadow-md focus-visible:shadow-primary/10 ${className}`}
      {...props}
    />
  );
});

export default Textarea;
