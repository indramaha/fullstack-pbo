import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppShell from "./components/layout/AppShell";
import DashboardPage from "./pages/DashboardPage";
import POSPage from "./pages/POSPage";
import ProductsPage from "./pages/ProductsPage";
import MembershipPlansPage from "./pages/MembershipPlansPage";
import MembersPage from "./pages/MembersPage";
import StaffPage from "./pages/StaffPage";
import TransactionsPage from "./pages/TransactionsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/kasir" element={<POSPage />} />
          <Route path="/produk" element={<ProductsPage />} />
          <Route path="/membership" element={<MembershipPlansPage />} />
          <Route path="/anggota" element={<MembersPage />} />
          <Route path="/staf" element={<StaffPage />} />
          <Route path="/transaksi" element={<TransactionsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
