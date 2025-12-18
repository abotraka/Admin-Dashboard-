import { CheckCheck, Dot, Inbox, Sparkles } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { notifications as seed, type NotificationItem } from "@/data/mock";

export function NotificationsPanel({ trigger }: { trigger: React.ReactNode }) {
  const [items, setItems] = React.useState<NotificationItem[]>(seed);
  const unread = items.filter((n) => n.unread).length;

  return (
    <Sheet>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent side="right" className="w-[420px] sm:w-[460px]">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-muted-foreground" />
              Notifications
            </span>
            <Button
              variant="outline"
              className="h-9 rounded-xl"
              onClick={() => setItems((prev) => prev.map((p) => ({ ...p, unread: false })))}
              disabled={!unread}
            >
              <CheckCheck className="mr-2 h-4 w-4" />
              Mark all read
            </Button>
          </SheetTitle>
        </SheetHeader>

        <div className="mt-4 grid gap-3">
          {items.length === 0 ? (
            <div className="grid place-items-center rounded-2xl border bg-card p-10 text-center">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-muted">
                <Inbox className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="mt-4 text-sm font-semibold">All caught up</div>
              <div className="mt-1 text-sm text-muted-foreground">No notifications right now.</div>
            </div>
          ) : (
            items.map((n) => (
              <button
                key={n.id}
                className={cn(
                  "rounded-2xl border bg-card p-4 text-left shadow-soft transition hover:-translate-y-0.5 hover:bg-muted/30",
                  n.unread && "ring-1 ring-ring/30"
                )}
                onClick={() => setItems((prev) => prev.map((p) => (p.id === n.id ? { ...p, unread: false } : p)))}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      {n.unread ? <Dot className="h-5 w-5 text-primary" /> : <span className="h-5 w-5" />}
                      <div className="text-sm font-semibold">{n.title}</div>
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">{n.description}</div>
                  </div>
                  <div className="text-xs text-muted-foreground">{n.time}</div>
                </div>
              </button>
            ))
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}


