import React from "react";

export function Dialog({ open, onOpenChange, children }) {
  React.useEffect(() => {
    function onKey(e){ if (e.key === 'Escape') onOpenChange?.(false) }
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onOpenChange]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => onOpenChange?.(false)} />
      <div className="relative z-10 w-[92%] max-w-xl rounded-2xl border border-border bg-card p-0 shadow-2xl">
        {children}
      </div>
    </div>
  );
}

export function DialogContent({ className = "", children }) {
  return <div className={`w-full p-6 ${className}`}>{children}</div>;
}
export function DialogHeader({ className = "", children }) {
  return <div className={`mb-2 ${className}`}>{children}</div>;
}
export function DialogTitle({ className = "", children }) {
  return <h2 className={`text-xl font-bold ${className}`}>{children}</h2>;
}
export function DialogDescription({ className = "", children }) {
  return <p className={`text-sm text-muted-foreground ${className}`}>{children}</p>;
}

export default Dialog;
