import React from "react";

// Minimal Select implementation that renders a native <select>
const SelectContext = React.createContext(null);

export function Select({ value, onValueChange, children }) {
  // Extract items and trigger props from children
  const items = [];
  let triggerProps = {};

  React.Children.forEach(children, (child) => {
    if (!child) return;
    if (child.type && child.type.displayName === 'SelectContent') {
      React.Children.forEach(child.props.children, (item) => {
        if (item && item.type && item.type.displayName === 'SelectItem') {
          items.push({ value: item.props.value, label: item.props.children });
        }
      });
    }
    if (child.type && child.type.displayName === 'SelectTrigger') {
      triggerProps = child.props || {};
    }
  });

  return (
    <SelectContext.Provider value={{ value, onValueChange, items }}>
      <div className="relative inline-block w-full">
        <SelectTrigger {...triggerProps} />
        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
    </SelectContext.Provider>
  );
}

export function SelectTrigger({ className = "", id, 'aria-invalid': ariaInvalid }) {
  const ctx = React.useContext(SelectContext);
  return (
    <select
      id={id}
      aria-invalid={ariaInvalid}
      className={`h-10 w-full appearance-none rounded-xl border border-border bg-card px-3 pr-9 text-foreground shadow-sm outline-none transition focus-visible:border-primary/40 focus-visible:shadow-md focus-visible:shadow-primary/10 ${className}`}
      value={ctx?.value}
      onChange={(e) => ctx?.onValueChange?.(e.target.value)}
    >
      {ctx?.items?.map((it) => (
        <option key={it.value} value={it.value}>{it.label}</option>
      ))}
    </select>
  );
}
SelectTrigger.displayName = 'SelectTrigger';

export function SelectContent({ children }) { return null; }
SelectContent.displayName = 'SelectContent';

export function SelectItem({ children }) { return <>{children}</>; }
SelectItem.displayName = 'SelectItem';

export function SelectValue() { return null; }
SelectValue.displayName = 'SelectValue';

export default Select;
