import React from "react";

const base = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none";
const sizes = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-6 text-base",
};
const variants = {
  solid: "bg-primary text-primary-foreground hover:opacity-90",
  outline: "border border-border bg-transparent text-foreground hover:bg-muted/40",
  ghost: "bg-transparent text-foreground hover:bg-muted/50",
};

export function Button({
  as: Comp = "button",
  className = "",
  size = "md",
  variant = "solid",
  ...props
}) {
  return (
    <Comp className={`${base} ${sizes[size] || sizes.md} ${variants[variant] || variants.solid} rounded-xl ${className}`} {...props} />
  );
}

export default Button;
