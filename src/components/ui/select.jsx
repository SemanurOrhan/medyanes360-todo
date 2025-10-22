import React from "react";

// Headless custom select with popover dropdown styled to match the design
const SelectContext = React.createContext(null);

export function Select({ value, onValueChange, children }) {
  // Extract items and trigger props
  const { items, triggerProps } = React.useMemo(() => {
    const acc = { items: [], triggerProps: {} };
    React.Children.forEach(children, (child) => {
      if (!child) return;
      if (child.type && child.type.displayName === "SelectContent") {
        React.Children.forEach(child.props.children, (item) => {
          if (item && item.type && item.type.displayName === "SelectItem") {
            acc.items.push({ value: item.props.value, label: item.props.children });
          }
        });
      }
      if (child.type && child.type.displayName === "SelectTrigger") {
        acc.triggerProps = child.props || {};
      }
    });
    return acc;
  }, [children]);

  const [open, setOpen] = React.useState(false);
  const [highlighted, setHighlighted] = React.useState(-1);
  const containerRef = React.useRef(null);

  // Close on outside click
  React.useEffect(() => {
    function onDoc(e) {
      if (open && containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
        setHighlighted(-1);
      }
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  const ctx = React.useMemo(
    () => ({
      value,
      onValueChange,
      items,
      open,
      setOpen,
      highlighted,
      setHighlighted,
    }),
    [value, onValueChange, items, open, highlighted]
  );

  return (
    <SelectContext.Provider value={ctx}>
      <div ref={containerRef} className="relative inline-block w-full">
        <SelectTrigger {...triggerProps} />
        {open && (
          <div className="absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-2xl border border-border/60 bg-card shadow-2xl">
            <ul role="listbox" aria-labelledby={triggerProps?.id} className="max-h-56 overflow-auto p-1">
              {items.map((it, idx) => {
                const selected = value === it.value;
                const active = highlighted === idx;
                return (
                  <li key={it.value}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={selected}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition ${
                        active
                          ? "bg-linear-to-r from-primary/10 to-secondary/10 text-primary"
                          : selected
                          ? "bg-primary/5 text-primary"
                          : "text-foreground hover:bg-primary/10 hover:text-primary"
                      }`}
                      onMouseEnter={() => ctx.setHighlighted(idx)}
                      onClick={() => {
                        onValueChange?.(it.value);
                        setOpen(false);
                        setHighlighted(-1);
                      }}
                    >
                      <span className="truncate pr-2">{it.label}</span>
                      {selected && (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </SelectContext.Provider>
  );
}

export function SelectTrigger({ className = "", id, "aria-invalid": ariaInvalid, children }) {
  const ctx = React.useContext(SelectContext);

  const selected = ctx.items.find((i) => i.value === ctx.value);

  function onKeyDown(e) {
    if (!ctx.open && (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      ctx.setOpen(true);
      if (ctx.items.length > 0) {
        const idx = ctx.items.findIndex((i) => i.value === ctx.value);
        ctx.setHighlighted(idx >= 0 ? idx : 0);
      }
    } else if (ctx.open) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (ctx.items.length > 0) {
          ctx.setHighlighted((h) => (h + 1) % ctx.items.length);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (ctx.items.length > 0) {
          ctx.setHighlighted((h) => (h - 1 + ctx.items.length) % ctx.items.length);
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        const it = ctx.items[ctx.highlighted];
        if (it) ctx.onValueChange?.(it.value);
        ctx.setOpen(false);
      } else if (e.key === "Escape") {
        ctx.setOpen(false);
      }
    }
  }

  return (
    <button
      id={id}
      type="button"
      aria-haspopup="listbox"
      aria-expanded={ctx.open}
      onClick={() => {
        ctx.setOpen((o) => !o);
        if (!ctx.open) {
          if (ctx.items.length > 0) {
            const idx = ctx.items.findIndex((i) => i.value === ctx.value);
            ctx.setHighlighted(idx >= 0 ? idx : 0);
          }
        }
      }}
      onKeyDown={onKeyDown}
      className={`h-10 w-full rounded-xl border bg-card px-3 pr-9 text-left text-foreground shadow-sm outline-none transition ${
        ariaInvalid ? "border-destructive/60 ring-2 ring-destructive/10" : "border-border focus-visible:border-primary/40 focus-visible:shadow-md focus-visible:shadow-primary/10"
      } ${className}`}
    >
      <span className="truncate">{children ?? selected?.label}</span>
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </span>
    </button>
  );
}
SelectTrigger.displayName = "SelectTrigger";

export function SelectContent({ children }) {
  return null;
}
SelectContent.displayName = "SelectContent";

export function SelectItem({ children }) {
  return <>{children}</>;
}
SelectItem.displayName = "SelectItem";

export function SelectValue() {
  const ctx = React.useContext(SelectContext);
  const selected = ctx.items.find((i) => i.value === ctx.value);
  return <>{selected ? selected.label : null}</>;
}
SelectValue.displayName = "SelectValue";

export default Select;
