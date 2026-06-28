import { useMemo } from "react";
import { Card, PageHeader, StatTile, Badge, EmptyState } from "../components/common/Common";
import { useFetch } from "../hooks/useFetch";
import { memberApi } from "../api/memberApi";
import { inventoryApi } from "../api/inventoryApi";
import { transactionApi } from "../api/transactionApi";
import { formatRupiah, formatDateTime } from "../utils/format";

export default function DashboardPage() {
  const members = useFetch(memberApi.getAll);
  const products = useFetch(inventoryApi.getAllProducts);
  const transactions = useFetch(transactionApi.getAll);
  const lowStock = useFetch(() => inventoryApi.getLowStock(5));

  const activeMembers = useMemo(
    () => members.data?.filter((m) => m.statusAktif).length ?? 0,
    [members.data]
  );

  const todayRevenue = useMemo(() => {
    if (!transactions.data) return 0;
    const today = new Date().toDateString();
    return transactions.data
      .filter((t) => t.status === "SELESAI" && new Date(t.tanggalWaktu).toDateString() === today)
      .reduce((sum, t) => sum + (t.items ?? []).reduce((s, i) => s + i.subtotal, 0), 0);
  }, [transactions.data]);

  const recentTransactions = useMemo(
    () => (transactions.data ?? []).slice(0, 6),
    [transactions.data]
  );

  return (
    <div>
      <PageHeader
        eyebrow="Ringkasan"
        title="Selamat datang kembali"
        description="Pantau performa gym, stok produk, dan aktivitas kasir hari ini dalam satu tampilan."
      />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        <Card>
          <StatTile label="Member Aktif" value={String(activeMembers)} tone="mint" />
        </Card>
        <Card>
          <StatTile label="Total Produk" value={String(products.data?.length ?? 0)} tone="neutral" />
        </Card>
        <Card>
          <StatTile label="Stok Menipis" value={String(lowStock.data?.length ?? 0)} tone="amber" />
        </Card>
        <Card>
          <StatTile label="Pendapatan Hari Ini" value={formatRupiah(todayRevenue)} tone="accent" />
        </Card>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16 }}>
        <Card padded={false}>
          <div style={{ padding: "18px 22px 6px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <h3 style={{ fontSize: 15 }}>Transaksi Terbaru</h3>
            <span style={{ fontSize: 12, color: "var(--ink-soft)" }}>{transactions.data?.length ?? 0} total</span>
          </div>
          {recentTransactions.length === 0 ? (
            <EmptyState title="Belum ada transaksi" description="Transaksi yang dibuat dari halaman Kasir akan muncul di sini." />
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID Transaksi</th>
                  <th>Kasir</th>
                  <th>Waktu</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((t) => (
                  <tr key={t.id}>
                    <td className="data-table__name">{t.idTransaksi}</td>
                    <td>{t.kasir?.nama ?? "-"}</td>
                    <td>{formatDateTime(t.tanggalWaktu)}</td>
                    <td>
                      <Badge tone={t.status === "SELESAI" ? "mint" : "amber"}>{t.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>

        <Card padded={false}>
          <div style={{ padding: "18px 22px 6px" }}>
            <h3 style={{ fontSize: 15 }}>Stok Menipis</h3>
          </div>
          {(lowStock.data ?? []).length === 0 ? (
            <EmptyState title="Stok aman" description="Tidak ada produk dengan stok di bawah ambang batas." />
          ) : (
            <div style={{ padding: "4px 22px 18px", display: "flex", flexDirection: "column", gap: 12 }}>
              {(lowStock.data ?? []).slice(0, 6).map((p) => (
                <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div className="data-table__name" style={{ fontSize: 13 }}>{p.namaBarang}</div>
                    <div className="data-table__sub">{p.kodeBarang}</div>
                  </div>
                  <Badge tone={p.stok === 0 ? "accent" : "amber"}>{p.stok} unit</Badge>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
