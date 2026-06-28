import { NavLink, Outlet } from "react-router-dom";
import "./AppShell.css";

const NAV_ITEMS = [
  { to: "/", label: "Ringkasan", icon: "◆" },
  { to: "/kasir", label: "Kasir", icon: "▣" },
  { to: "/produk", label: "Produk", icon: "▥" },
  { to: "/membership", label: "Paket Membership", icon: "◈" },
  { to: "/anggota", label: "Anggota", icon: "◉" },
  { to: "/staf", label: "Staf", icon: "▴" },
  { to: "/transaksi", label: "Riwayat Transaksi", icon: "≡" },
];

export default function AppShell() {
  return (
    <div className="shell">
      <aside className="shell__sidebar">
        <div className="shell__brand">
          <span className="shell__brand-mark">IB</span>
          <div className="shell__brand-text">
            <strong>IronBase</strong>
            <span>Gym &amp; Inventory</span>
          </div>
        </div>

        <nav className="shell__nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                "shell__nav-item" + (isActive ? " shell__nav-item--active" : "")
              }
            >
              <span className="shell__nav-icon" aria-hidden>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="shell__footer">
          <span className="shell__footer-dot" />
          API: localhost:8080
        </div>
      </aside>

      <main className="shell__main">
        <Outlet />
      </main>
    </div>
  );
}
