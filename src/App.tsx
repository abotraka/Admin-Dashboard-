import { Navigate, Route, Routes } from "react-router-dom";
import * as React from "react";

import { PageTransition } from "@/components/page-transition";

const LoginPage = React.lazy(() => import("@/pages/login").then((m) => ({ default: m.LoginPage })));
const DashboardLayoutLazy = React.lazy(() =>
  import("@/layouts/dashboard-layout").then((m) => ({ default: m.DashboardLayout }))
);
const DashboardHomePage = React.lazy(() =>
  import("@/pages/dashboard-home").then((m) => ({ default: m.DashboardHomePage }))
);
const UsersPage = React.lazy(() => import("@/pages/users").then((m) => ({ default: m.UsersPage })));
const ProductsPage = React.lazy(() => import("@/pages/products").then((m) => ({ default: m.ProductsPage })));
const OrdersPage = React.lazy(() => import("@/pages/orders").then((m) => ({ default: m.OrdersPage })));

export default function App() {
  return (
    <PageTransition>
      <React.Suspense
        fallback={
          <div className="min-h-dvh grid place-items-center p-6">
            <div className="text-sm text-muted-foreground">Loading UI…</div>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />

          <Route path="/app" element={<DashboardLayoutLazy />}>
            <Route index element={<DashboardHomePage />} />
            <Route path="users" element={<UsersPage />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="orders" element={<OrdersPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </React.Suspense>
    </PageTransition>
  );
}
