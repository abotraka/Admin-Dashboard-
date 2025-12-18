import * as React from "react";
import { useNavigate } from "react-router-dom";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const items = [
  { label: "Overview", to: "/app" },
  { label: "Users", to: "/app/users" },
  { label: "Products", to: "/app/products" },
  { label: "Orders", to: "/app/orders" },
];

/**
 * Lightweight “command palette” for portfolio polish (no extra deps).
 * Open via Ctrl/Cmd + K. This stays frontend-only.
 */
export function CommandPalette() {
  const navigate = useNavigate();
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Quick search</DialogTitle>
        </DialogHeader>
        <div className="grid gap-3">
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Type to search… (Ctrl/Cmd + K)"
            className="h-11 rounded-xl"
          />
          <div className="overflow-hidden rounded-2xl border">
            {filtered.length ? (
              <div className="divide-y">
                {filtered.map((i) => (
                  <button
                    key={i.to}
                    className={cn(
                      "flex w-full items-center justify-between px-3 py-2 text-left text-sm transition hover:bg-muted/50"
                    )}
                    onClick={() => {
                      navigate(i.to);
                      setOpen(false);
                      setQ("");
                    }}
                  >
                    <span>{i.label}</span>
                    <span className="text-xs text-muted-foreground">↵</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-6 text-sm text-muted-foreground">No matches.</div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}


