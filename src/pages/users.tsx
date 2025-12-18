import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Plus, Trash2, UserPlus2 } from "lucide-react";
import * as React from "react";
import { toast } from "sonner";

import { DataTable } from "@/components/data-table/data-table";
import { selectionColumn } from "@/components/data-table/selection-column";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { type UserRow } from "@/data/mock";
import { generateUsers } from "@/data/generate";

function StatusBadge({ status }: { status: UserRow["status"] }) {
  const variant =
    status === "Active" ? "default" : status === "Invited" ? "secondary" : "destructive";
  return <Badge variant={variant}>{status}</Badge>;
}

export function UsersPage() {
  const [open, setOpen] = React.useState(false);
  const [role, setRole] = React.useState<"all" | UserRow["role"]>("all");
  const [status, setStatus] = React.useState<"all" | UserRow["status"]>("all");

  const filtered = React.useMemo(() => {
    const all = generateUsers(64);
    return all.filter((u) => {
      if (role !== "all" && u.role !== role) return false;
      if (status !== "all" && u.status !== status) return false;
      return true;
    });
  }, [role, status]);

  const columns = React.useMemo<ColumnDef<UserRow>[]>(
    () => [
      selectionColumn<UserRow>(),
      {
        accessorKey: "name",
        header: "User",
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9">
              <AvatarImage src={row.original.avatarUrl} alt={row.original.name} />
              <AvatarFallback>{row.original.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="truncate font-medium">{row.original.name}</div>
              <div className="truncate text-xs text-muted-foreground">{row.original.email}</div>
            </div>
          </div>
        ),
      },
      { accessorKey: "role", header: "Role" },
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
              <DropdownMenuItem
                onClick={() => {
                  setOpen(true);
                  toast("Edit user (UI only)", { description: row.original.email });
                }}
              >
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem>View</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">Suspend</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ],
    []
  );

  return (
    <>
      <DataTable
        title="Users"
        description="Manage team members, roles, and access. Frontend-only demo."
        data={filtered}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Search users…"
        filters={
          <div className="flex flex-col gap-2 rounded-2xl border bg-card p-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <Select value={role} onValueChange={(v) => setRole(v as typeof role)}>
                <SelectTrigger className="h-9 w-[170px] rounded-xl">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All roles</SelectItem>
                  <SelectItem value="Admin">Admin</SelectItem>
                  <SelectItem value="Manager">Manager</SelectItem>
                  <SelectItem value="Support">Support</SelectItem>
                  <SelectItem value="Viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
              <Select value={status} onValueChange={(v) => setStatus(v as typeof status)}>
                <SelectTrigger className="h-9 w-[170px] rounded-xl">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All status</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Invited">Invited</SelectItem>
                  <SelectItem value="Suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
              <Separator orientation="vertical" className="mx-1 hidden h-6 md:block" />
              <Button
                variant="outline"
                className="h-9 rounded-xl"
                onClick={() => {
                  setRole("all");
                  setStatus("all");
                }}
              >
                Reset filters
              </Button>
            </div>
            <div className="text-sm text-muted-foreground">
              Tip: use the search box to refine the current filtered set.
            </div>
          </div>
        }
        bulkActions={(selected, clear) => (
          <>
            <Button
              variant="outline"
              className="rounded-xl"
              onClick={() => {
                toast("Invite sent (UI only)", { description: `${selected.length} users` });
                clear();
              }}
            >
              <UserPlus2 className="mr-2 h-4 w-4" />
              Invite
            </Button>
            <Button
              variant="destructive"
              className="rounded-xl"
              onClick={() => {
                toast.error("Deleted (UI only)", { description: `${selected.length} users` });
                clear();
              }}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>
          </>
        )}
        toolbarRight={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="h-10 rounded-xl">
                <Plus className="mr-2 h-4 w-4" />
                Add user
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Add / Edit user</DialogTitle>
                <DialogDescription>UI-only form — no backend connected.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Full name" className="h-11 rounded-xl" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" placeholder="name@company.com" className="h-11 rounded-xl" />
                </div>
                <div className="grid gap-2">
                  <Label>Role</Label>
                  <Select defaultValue="Viewer">
                    <SelectTrigger className="h-11 rounded-xl">
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Admin">Admin</SelectItem>
                      <SelectItem value="Manager">Manager</SelectItem>
                      <SelectItem value="Support">Support</SelectItem>
                      <SelectItem value="Viewer">Viewer</SelectItem>
                    </SelectContent>
                  </Select>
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
    </>
  );
}


