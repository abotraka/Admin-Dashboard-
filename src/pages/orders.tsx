import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import * as React from "react";
import { toast } from "sonner";

import { DataTable } from "@/components/data-table/data-table";
import { selectionColumn } from "@/components/data-table/selection-column";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { type OrderRow } from "@/data/mock";
import { generateOrders } from "@/data/generate";

function StatusBadge({ status }: { status: OrderRow["status"] }) {
  const variant = status === "Paid" ? "default" : status === "Pending" ? "secondary" : "destructive";
  return <Badge variant={variant}>{status}</Badge>;
}

export function OrdersPage() {
  const [status, setStatus] = React.useState<"all" | OrderRow["status"]>("all");
  const [channel, setChannel] = React.useState<"all" | OrderRow["channel"]>("all");

  const filtered = React.useMemo(() => {
    const all = generateOrders(80);
    return all.filter((o) => {
      if (status !== "all" && o.status !== status) return false;
      if (channel !== "all" && o.channel !== channel) return false;
      return true;
    });
  }, [status, channel]);

  const columns = React.useMemo<ColumnDef<OrderRow>[]>(
    () => [
      selectionColumn<OrderRow>(),
      { accessorKey: "id", header: "Order" },
      { accessorKey: "customer", header: "Customer" },
      {
        accessorKey: "total",
        header: "Total",
        cell: ({ row }) => `$${row.original.total.toFixed(2)}`,
      },
      { accessorKey: "items", header: "Items" },
      { accessorKey: "channel", header: "Channel" },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
      { accessorKey: "createdAt", header: "Created" },
      {
        id: "actions",
        header: "",
        cell: ({ row }) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-xl" aria-label="Open menu">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem onClick={() => toast("View order (UI only)", { description: row.original.id })}>
                View
              </DropdownMenuItem>
              <DropdownMenuItem>Download invoice</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">Refund</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ],
    []
  );

  return (
    <DataTable
      title="Orders"
      description="Payment status, channels, and order history — frontend-only."
      data={filtered}
      columns={columns}
      searchKey="customer"
      searchPlaceholder="Search orders…"
      filters={
        <div className="flex flex-col gap-2 rounded-2xl border bg-card p-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <Select value={status} onValueChange={(v) => setStatus(v as typeof status)}>
              <SelectTrigger className="h-9 w-[170px] rounded-xl">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All status</SelectItem>
                <SelectItem value="Paid">Paid</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Refunded">Refunded</SelectItem>
              </SelectContent>
            </Select>
            <Select value={channel} onValueChange={(v) => setChannel(v as typeof channel)}>
              <SelectTrigger className="h-9 w-[170px] rounded-xl">
                <SelectValue placeholder="Channel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All channels</SelectItem>
                <SelectItem value="Web">Web</SelectItem>
                <SelectItem value="Mobile">Mobile</SelectItem>
                <SelectItem value="POS">POS</SelectItem>
              </SelectContent>
            </Select>
            <Separator orientation="vertical" className="mx-1 hidden h-6 md:block" />
            <Button
              variant="outline"
              className="h-9 rounded-xl"
              onClick={() => {
                setStatus("all");
                setChannel("all");
              }}
            >
              Reset filters
            </Button>
          </div>
          <div className="text-sm text-muted-foreground">Try filtering by status + channel.</div>
        </div>
      }
    />
  );
}


