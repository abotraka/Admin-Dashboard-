export type Kpi = {
  id: "users" | "revenue" | "orders" | "growth";
  label: string;
  value: number;
  deltaPct: number;
};

export type MonthlyStat = {
  month: string;
  users: number;
  revenue: number;
  orders: number;
};

export type Activity = {
  id: string;
  actor: { name: string; avatarUrl: string };
  action: string;
  target: string;
  time: string;
  status: "success" | "warning" | "info";
};

export type UserRow = {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Manager" | "Support" | "Viewer";
  status: "Active" | "Invited" | "Suspended";
  createdAt: string;
  avatarUrl: string;
};

export type ProductRow = {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  status: "Active" | "Draft" | "Archived";
  category: string;
  updatedAt: string;
};

export type OrderRow = {
  id: string;
  customer: string;
  total: number;
  items: number;
  channel: "Web" | "Mobile" | "POS";
  status: "Paid" | "Pending" | "Refunded";
  createdAt: string;
};

export const kpis: Kpi[] = [
  { id: "users", label: "Active Users", value: 48210, deltaPct: 12.4 },
  { id: "revenue", label: "Revenue", value: 128430, deltaPct: 8.1 },
  { id: "orders", label: "Orders", value: 3921, deltaPct: -2.2 },
  { id: "growth", label: "Growth", value: 24.6, deltaPct: 3.9 },
];

export const monthly: MonthlyStat[] = [
  { month: "Jan", users: 12000, revenue: 18000, orders: 610 },
  { month: "Feb", users: 14500, revenue: 21000, orders: 720 },
  { month: "Mar", users: 16000, revenue: 26000, orders: 790 },
  { month: "Apr", users: 17500, revenue: 30000, orders: 880 },
  { month: "May", users: 19100, revenue: 33500, orders: 940 },
  { month: "Jun", users: 21000, revenue: 36000, orders: 1020 },
  { month: "Jul", users: 23500, revenue: 39500, orders: 1120 },
  { month: "Aug", users: 25200, revenue: 42000, orders: 1210 },
  { month: "Sep", users: 26800, revenue: 45100, orders: 1310 },
  { month: "Oct", users: 29100, revenue: 48200, orders: 1420 },
  { month: "Nov", users: 31900, revenue: 51900, orders: 1560 },
  { month: "Dec", users: 34800, revenue: 56500, orders: 1700 },
];

export const activity: Activity[] = [
  {
    id: "a1",
    actor: { name: "Amina Hassan", avatarUrl: "https://i.pravatar.cc/80?img=5" },
    action: "approved",
    target: "Refund #RF-2041",
    time: "2m ago",
    status: "success",
  },
  {
    id: "a2",
    actor: { name: "Omar Ali", avatarUrl: "https://i.pravatar.cc/80?img=12" },
    action: "flagged",
    target: "Order #OD-8842",
    time: "18m ago",
    status: "warning",
  },
  {
    id: "a3",
    actor: { name: "Sara Youssef", avatarUrl: "https://i.pravatar.cc/80?img=32" },
    action: "created",
    target: "New product “Nimbus”",
    time: "1h ago",
    status: "info",
  },
  {
    id: "a4",
    actor: { name: "Mahmoud Samy", avatarUrl: "https://i.pravatar.cc/80?img=22" },
    action: "invited",
    target: "team member",
    time: "3h ago",
    status: "success",
  },
];

export const users: UserRow[] = [
  {
    id: "u_1001",
    name: "Amina Hassan",
    email: "amina@company.com",
    role: "Admin",
    status: "Active",
    createdAt: "2025-09-12",
    avatarUrl: "https://i.pravatar.cc/80?img=5",
  },
  {
    id: "u_1002",
    name: "Omar Ali",
    email: "omar@company.com",
    role: "Manager",
    status: "Active",
    createdAt: "2025-10-03",
    avatarUrl: "https://i.pravatar.cc/80?img=12",
  },
  {
    id: "u_1003",
    name: "Sara Youssef",
    email: "sara@company.com",
    role: "Support",
    status: "Invited",
    createdAt: "2025-11-19",
    avatarUrl: "https://i.pravatar.cc/80?img=32",
  },
  {
    id: "u_1004",
    name: "Mahmoud Samy",
    email: "mahmoud@company.com",
    role: "Viewer",
    status: "Suspended",
    createdAt: "2025-08-28",
    avatarUrl: "https://i.pravatar.cc/80?img=22",
  },
];

export const products: ProductRow[] = [
  {
    id: "p_2001",
    name: "Nimbus Headphones",
    sku: "NMB-HP-01",
    price: 129.0,
    stock: 84,
    status: "Active",
    category: "Audio",
    updatedAt: "2025-12-02",
  },
  {
    id: "p_2002",
    name: "Arc Wireless Mouse",
    sku: "ARC-MS-07",
    price: 49.99,
    stock: 12,
    status: "Active",
    category: "Accessories",
    updatedAt: "2025-11-21",
  },
  {
    id: "p_2003",
    name: "Helio Smart Lamp",
    sku: "HLO-LP-03",
    price: 79.0,
    stock: 0,
    status: "Draft",
    category: "Home",
    updatedAt: "2025-12-10",
  },
  {
    id: "p_2004",
    name: "Vector Backpack",
    sku: "VTR-BP-02",
    price: 89.0,
    stock: 43,
    status: "Archived",
    category: "Lifestyle",
    updatedAt: "2025-10-17",
  },
];

export const orders: OrderRow[] = [
  { id: "od_8842", customer: "Nour Ibrahim", total: 329.5, items: 3, channel: "Web", status: "Paid", createdAt: "2025-12-17" },
  { id: "od_8843", customer: "Youssef Adel", total: 49.99, items: 1, channel: "Mobile", status: "Pending", createdAt: "2025-12-17" },
  { id: "od_8844", customer: "Salma Fathy", total: 129.0, items: 1, channel: "Web", status: "Paid", createdAt: "2025-12-16" },
  { id: "od_8845", customer: "Hany Mostafa", total: 89.0, items: 1, channel: "POS", status: "Refunded", createdAt: "2025-12-15" },
];

/**
 * NOTE:
 * For a more realistic demo (pagination/filter performance),
 * see `src/data/generate.ts` and swap these arrays for generated data.
 */

export type NotificationItem = {
  id: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  tone: "info" | "success" | "warning";
};

export const notifications: NotificationItem[] = [
  {
    id: "n1",
    title: "New order received",
    description: "Order #od_8846 was placed via Mobile.",
    time: "Just now",
    unread: true,
    tone: "info",
  },
  {
    id: "n2",
    title: "Inventory low",
    description: "Arc Wireless Mouse stock dropped below 20.",
    time: "12m ago",
    unread: true,
    tone: "warning",
  },
  {
    id: "n3",
    title: "Payout completed",
    description: "Weekly payout has been processed successfully.",
    time: "2h ago",
    unread: false,
    tone: "success",
  },
];


