import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, TrendingUp, Users } from "lucide-react";
import * as React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip as ReTooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { activity, kpis, monthly } from "@/data/mock";

function formatCompact(n: number) {
  return Intl.NumberFormat(undefined, { notation: "compact", maximumFractionDigits: 1 }).format(n);
}

function AnimatedNumber({ value, format }: { value: number; format?: (n: number) => string }) {
  const [v, setV] = React.useState(0);
  React.useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 900;
    const from = 0;
    const to = value;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setV(from + (to - from) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  const display = format ? format(v) : formatCompact(v);
  return <span>{display}</span>;
}

export function DashboardHomePage() {
  const [loading] = React.useState(false); // UI-only: flip to true if you want to demo skeletons.

  return (
    <div className="grid gap-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
          <p className="text-sm text-muted-foreground">Your performance snapshot for the last 12 months.</p>
        </div>
        <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
          <div className="rounded-2xl border bg-card px-4 py-2 text-sm shadow-soft">
            <span className="inline-flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              Pro UI demo
            </span>
          </div>
        </motion.div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => {
          const up = k.deltaPct >= 0;
          return (
            <Card key={k.id} className="rounded-2xl shadow-soft">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">{k.label}</CardTitle>
              </CardHeader>
              <CardContent className="flex items-end justify-between gap-3">
                <div className="text-3xl font-semibold tracking-tight">
                  {k.id === "revenue" ? (
                    <>
                      ${""}
                      <AnimatedNumber value={k.value} format={(n) => formatCompact(n)} />
                    </>
                  ) : k.id === "growth" ? (
                    <>
                      <AnimatedNumber value={k.value} format={(n) => n.toFixed(1)} />%
                    </>
                  ) : (
                    <AnimatedNumber value={k.value} />
                  )}
                </div>
                <div
                  className={cn(
                    "inline-flex items-center gap-1 rounded-xl px-2 py-1 text-xs font-medium",
                    up ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                  )}
                >
                  {up ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                  {Math.abs(k.deltaPct)}%
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="rounded-2xl shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">Monthly users</CardTitle>
          </CardHeader>
          <CardContent className="h-[320px]">
            {loading ? (
              <Skeleton className="h-full w-full rounded-2xl" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthly}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} width={36} />
                  <ReTooltip />
                  <Line type="monotone" dataKey="users" stroke="hsl(var(--chart-1))" strokeWidth={2.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">Revenue vs Orders</CardTitle>
          </CardHeader>
          <CardContent className="h-[320px]">
            {loading ? (
              <Skeleton className="h-full w-full rounded-2xl" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthly}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} width={36} />
                  <ReTooltip />
                  <Legend />
                  <Bar dataKey="revenue" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="orders" fill="hsl(var(--chart-4))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-2xl shadow-soft">
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle className="text-base">Recent activity</CardTitle>
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            Team feed
          </div>
        </CardHeader>
        <CardContent>
          {activity.length === 0 ? (
            <div className="rounded-2xl border p-8 text-center">
              <div className="text-sm font-medium">No activity yet</div>
              <div className="mt-1 text-sm text-muted-foreground">This is an empty state placeholder.</div>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Actor</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Target</TableHead>
                    <TableHead className="text-right">Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activity.map((a) => (
                    <TableRow key={a.id}>
                      <TableCell className="font-medium">{a.actor.name}</TableCell>
                      <TableCell className="text-muted-foreground">{a.action}</TableCell>
                      <TableCell>{a.target}</TableCell>
                      <TableCell className="text-right text-muted-foreground">{a.time}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}


