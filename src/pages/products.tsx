import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Plus } from "lucide-react";
import * as React from "react";
import { toast } from "sonner";

import { DataTable } from "@/components/data-table/data-table";
import { selectionColumn } from "@/components/data-table/selection-column";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { type ProductRow } from "@/data/mock";
import { generateProducts } from "@/data/generate";

function StockBadge({ stock }: { stock: number }) {
  if (stock <= 0) return <Badge variant="destructive">Out</Badge>;
  if (stock < 20) return <Badge variant="secondary">Low</Badge>;
  return <Badge variant="default">In</Badge>;
}

export function ProductsPage() {
  const [open, setOpen] = React.useState(false);
  const [category, setCategory] = React.useState<"all" | ProductRow["category"]>("all");
  const [status, setStatus] = React.useState<"all" | ProductRow["status"]>("all");

  const filtered = React.useMemo(() => {
    const all = generateProducts(60);
    return all.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (status !== "all" && p.status !== status) return false;
      return true;
    });
  }, [category, status]);

  const columns = React.useMemo<ColumnDef<ProductRow>[]>(
    () => [
      selectionColumn<ProductRow>(),
      { accessorKey: "name", header: "Product" },
      { accessorKey: "sku", header: "SKU" },
      { accessorKey: "category", header: "Category" },
      {
        accessorKey: "price",
        header: "Price",
        cell: ({ row }) => `$${row.original.price.toFixed(2)}`,
      },
      {
        accessorKey: "stock",
        header: "Stock",
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <StockBadge stock={row.original.stock} />
            <span className="text-sm text-muted-foreground">{row.original.stock}</span>
          </div>
        ),
      },
      { accessorKey: "updatedAt", header: "Updated" },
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
              <DropdownMenuItem
                onClick={() => {
                  setOpen(true);
                  toast("Edit product (UI only)", { description: row.original.sku });
                }}
              >
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem>Duplicate</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">Archive</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ],
    []
  );

  return (
    <DataTable
      title="Products"
      description="Inventory, pricing, and product lifecycle — frontend-only."
      data={filtered}
      columns={columns}
      searchKey="name"
      searchPlaceholder="Search products…"
      filters={
        <div className="flex flex-col gap-2 rounded-2xl border bg-card p-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <Select value={category} onValueChange={(v) => setCategory(v as typeof category)}>
              <SelectTrigger className="h-9 w-[170px] rounded-xl">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All categories</SelectItem>
                <SelectItem value="Audio">Audio</SelectItem>
                <SelectItem value="Accessories">Accessories</SelectItem>
                <SelectItem value="Home">Home</SelectItem>
                <SelectItem value="Lifestyle">Lifestyle</SelectItem>
              </SelectContent>
            </Select>
            <Select value={status} onValueChange={(v) => setStatus(v as typeof status)}>
              <SelectTrigger className="h-9 w-[170px] rounded-xl">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All status</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Draft">Draft</SelectItem>
                <SelectItem value="Archived">Archived</SelectItem>
              </SelectContent>
            </Select>
            <Separator orientation="vertical" className="mx-1 hidden h-6 md:block" />
            <Button
              variant="outline"
              className="h-9 rounded-xl"
              onClick={() => {
                setCategory("all");
                setStatus("all");
              }}
            >
              Reset filters
            </Button>
          </div>
          <div className="text-sm text-muted-foreground">Stock badges highlight inventory health.</div>
        </div>
      }
      toolbarRight={
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="h-10 rounded-xl">
              <Plus className="mr-2 h-4 w-4" />
              Add product
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Add / Edit product</DialogTitle>
              <DialogDescription>UI-only form — no backend connected.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="Product name" className="h-11 rounded-xl" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="sku">SKU</Label>
                <Input id="sku" placeholder="SKU-000" className="h-11 rounded-xl" />
              </div>
              <div className="grid gap-2">
                <Label>Category</Label>
                <Select defaultValue="Accessories">
                  <SelectTrigger className="h-11 rounded-xl">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Audio">Audio</SelectItem>
                    <SelectItem value="Accessories">Accessories</SelectItem>
                    <SelectItem value="Home">Home</SelectItem>
                    <SelectItem value="Lifestyle">Lifestyle</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="grid gap-2">
                  <Label htmlFor="price">Price</Label>
                  <Input id="price" placeholder="99.00" className="h-11 rounded-xl" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="stock">Stock</Label>
                  <Input id="stock" placeholder="0" className="h-11 rounded-xl" />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" className="rounded-xl" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button
                  className="rounded-xl"
                  onClick={() => {
                    toast.success("Saved (UI only)", { description: "No backend request was made." });
                    setOpen(false);
                  }}
                >
                  Save changes
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      }
    />
  );
}


