import React from "react";

export function Label({ className = "", ...props }) {
  return <label className={`text-sm font-medium text-foreground ${className}`} {...props} />;
}

export default Label;
