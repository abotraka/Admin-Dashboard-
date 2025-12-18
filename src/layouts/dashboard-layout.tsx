import { Bell, Home, Menu, Package, Search, ShoppingCart, Users } from "lucide-react";
import * as React from "react";
import { NavLink, Outlet } from "react-router-dom";

import { ThemeToggle } from "@/components/theme-toggle";
import { CommandPalette } from "@/components/command-palette";
import { NotificationsPanel } from "@/components/notifications/notifications-panel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/app", label: "Overview", icon: Home },
  { to: "/app/users", label: "Users", icon: Users },
  { to: "/app/products", label: "Products", icon: Package },
  { to: "/app/orders", label: "Orders", icon: ShoppingCart },
];

function Sidebar({ collapsed, onCollapse }: { collapsed: boolean; onCollapse: (v: boolean) => void }) {
  return (
    <aside
      className={cn(
        "hidden md:flex h-dvh shrink-0 flex-col border-r bg-sidebar text-sidebar-foreground",
        collapsed ? "w-20" : "w-72"
      )}
    >
      <div className="flex h-16 items-center gap-3 px-4">
        <div className="grid h-9 w-9 place-items-center rounded-2xl bg-sidebar-primary text-sidebar-primary-foreground">
          <span className="text-sm font-semibold">MD</span>
        </div>
        {!collapsed && (
          <div className="leading-tight">
            <div className="text-sm font-semibold">Modern Dashboard</div>
            <div className="text-xs text-muted-foreground">UI showcase</div>
          </div>
        )}
        <div className="ml-auto">
          <Button variant="ghost" size="icon" onClick={() => onCollapse(!collapsed)} aria-label="Collapse sidebar">
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <Separator />
      <nav className="grid gap-1 p-2">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/app"}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition hover:bg-sidebar-accent",
                isActive && "bg-sidebar-accent text-sidebar-accent-foreground"
              )
            }
          >
            <item.icon className={cn("h-4 w-4 text-muted-foreground", collapsed && "mx-auto")} />
            <span className={cn("truncate", collapsed && "sr-only")}>{item.label}</span>
            {!collapsed && <span className="ml-auto text-xs text-muted-foreground">↵</span>}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto p-3">
        <div className={cn("rounded-2xl border bg-card p-3", collapsed && "p-2")}>
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9">
              <AvatarImage src="https://i.pravatar.cc/80?img=68" alt="Profile" />
              <AvatarFallback>OA</AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="min-w-0">
                <div className="truncate text-sm font-medium">OOST Admin</div>
                <div className="truncate text-xs text-muted-foreground">Recruiter-ready UI</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}

function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-2xl bg-primary text-primary-foreground">
            <span className="text-sm font-semibold">MD</span>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold">Modern Dashboard</div>
            <div className="text-xs text-muted-foreground">UI showcase</div>
          </div>
        </div>
        <nav className="grid gap-1">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/app"}
              className={({ isActive }) =>
                cn(
                  "rounded-xl px-3 py-2 text-sm transition hover:bg-accent",
                  isActive && "bg-accent text-accent-foreground"
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}

export function DashboardLayout() {
  const [collapsed, setCollapsed] = React.useState(false);
  const [query, setQuery] = React.useState("");
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <CommandPalette />
      <div className="flex">
        <Sidebar collapsed={collapsed} onCollapse={setCollapsed} />
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-40 border-b bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/55">
            <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4">
              <MobileNav />
              <div className="relative hidden flex-1 md:block">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="h-10 rounded-xl pl-9"
                  placeholder="Search users, orders, products…"
                />
              </div>
              <div className="ml-auto flex items-center gap-1">
                <ThemeToggle />
                <NotificationsPanel
                  trigger={
                    <Button variant="ghost" size="icon" aria-label="Notifications">
                      <Bell className="h-4 w-4" />
                    </Button>
                  }
                />
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-9 gap-2 rounded-xl px-2">
                      <Avatar className="h-7 w-7">
                        <AvatarImage src="https://i.pravatar.cc/80?img=68" alt="Profile" />
                        <AvatarFallback>OA</AvatarFallback>
                      </Avatar>
                      <span className="hidden text-sm font-medium md:inline">OOST</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>My account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Profile</DropdownMenuItem>
                    <DropdownMenuItem>Settings</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive">Sign out (UI)</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </header>

          <main className="mx-auto w-full max-w-7xl flex-1 p-4 md:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}


