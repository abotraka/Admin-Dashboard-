import type { OrderRow, ProductRow, UserRow } from "@/data/mock";

const first = ["Amina", "Omar", "Sara", "Mahmoud", "Nour", "Salma", "Youssef", "Hany", "Mariam", "Karim", "Rana", "Mostafa"];
const last = ["Hassan", "Ali", "Youssef", "Samy", "Ibrahim", "Fathy", "Adel", "Mostafa", "Said", "Kamel", "Nabil", "Hamada"];

function pick<T>(arr: T[], i: number) {
  return arr[i % arr.length];
}

export function generateUsers(count = 48): UserRow[] {
  const roles: UserRow["role"][] = ["Admin", "Manager", "Support", "Viewer"];
  const status: UserRow["status"][] = ["Active", "Invited", "Suspended"];
  return Array.from({ length: count }).map((_, i) => {
    const name = `${pick(first, i)} ${pick(last, i + 3)}`;
    return {
      id: `u_${1000 + i}`,
      name,
      email: `${name.toLowerCase().replace(" ", ".")}@company.com`,
      role: roles[i % roles.length],
      status: status[i % status.length],
      createdAt: `2025-${String((i % 12) + 1).padStart(2, "0")}-${String((i % 27) + 1).padStart(2, "0")}`,
      avatarUrl: `https://i.pravatar.cc/80?img=${(i % 70) + 1}`,
    };
  });
}

export function generateProducts(count = 52): ProductRow[] {
  const categories: ProductRow["category"][] = ["Audio", "Accessories", "Home", "Lifestyle"];
  const status: ProductRow["status"][] = ["Active", "Draft", "Archived"];
  return Array.from({ length: count }).map((_, i) => ({
    id: `p_${2000 + i}`,
    name: `Product ${i + 1}`,
    sku: `SKU-${String(i + 1).padStart(3, "0")}`,
    price: Math.round((19 + (i % 20) * 7.25) * 100) / 100,
    stock: (i * 7) % 120,
    status: status[i % status.length],
    category: categories[i % categories.length],
    updatedAt: `2025-${String(((i + 2) % 12) + 1).padStart(2, "0")}-${String((i % 27) + 1).padStart(2, "0")}`,
  }));
}

export function generateOrders(count = 64): OrderRow[] {
  const channels: OrderRow["channel"][] = ["Web", "Mobile", "POS"];
  const status: OrderRow["status"][] = ["Paid", "Pending", "Refunded"];
  return Array.from({ length: count }).map((_, i) => ({
    id: `od_${8800 + i}`,
    customer: `${pick(first, i + 2)} ${pick(last, i + 7)}`,
    total: Math.round((29 + (i % 9) * 41.5) * 100) / 100,
    items: (i % 5) + 1,
    channel: channels[i % channels.length],
    status: status[i % status.length],
    createdAt: `2025-12-${String(((i + 3) % 27) + 1).padStart(2, "0")}`,
  }));
}


