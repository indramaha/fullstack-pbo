import { useState } from "react";
import { PageHeader, Card, Badge, Button, StockBar, EmptyState } from "../components/common/Common";
import { useFetch } from "../hooks/useFetch";
import { inventoryApi } from "../api/inventoryApi";
import { formatRupiah, formatDate } from "../utils/format";
import ProductFormModal from "../components/common/ProductFormModal";
import type { Merchandise, Supplement } from "../types/product";

export default function ProductsPage() {
  const products = useFetch(inventoryApi.getAllProducts);
  const [filter, setFilter] = useState<"ALL" | "SUPPLEMENT" | "MERCHANDISE">("ALL");
  const [modalOpen, setModalOpen] = useState<null | "SUPPLEMENT" | "MERCHANDISE">(null);

  const filtered = (products.data ?? []).filter((p) =>
    filter === "ALL" ? true : p.tipeProduk === filter
  );

  return (
    <div>
      <PageHeader
        eyebrow="Inventaris"
        title="Produk Gym"
        description="Kelola suplemen dan merchandise. Stok berkurang otomatis saat transaksi kasir diselesaikan."
        action={
          <div style={{ display: "flex", gap: 8 }}>
            <Button variant="secondary" onClick={() => setModalOpen("SUPPLEMENT")}>+ Suplemen</Button>
            <Button variant="primary" onClick={() => setModalOpen("MERCHANDISE")}>+ Merchandise</Button>
          </div>
        }
      />

      <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
        {(["ALL", "SUPPLEMENT", "MERCHANDISE"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="btn btn--ghost"
            style={{
              background: filter === f ? "var(--navy-900)" : "transparent",
              color: filter === f ? "#fff" : "var(--ink)",
              borderColor: filter === f ? "var(--navy-900)" : "var(--line)",
            }}
          >
            {f === "ALL" ? "Semua" : f === "SUPPLEMENT" ? "Suplemen" : "Merchandise"}
          </button>
        ))}
      </div>

      <Card padded={false}>
        {filtered.length === 0 ? (
          <EmptyState
            title="Belum ada produk"
            description="Tambahkan suplemen atau merchandise pertama menggunakan tombol di atas."
          />
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Produk</th>
                <th>Kategori</th>
                <th>Harga</th>
                <th>Stok</th>
                <th>Info Tambahan</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={`${p.tipeProduk}-${p.id}`}>
                  <td>
                    <div className="data-table__name">{p.namaBarang}</div>
                    <div className="data-table__sub">{p.kodeBarang}</div>
                  </td>
                  <td>
                    <Badge tone={p.tipeProduk === "SUPPLEMENT" ? "accent" : "neutral"}>
                      {p.tipeProduk === "SUPPLEMENT" ? "Suplemen" : "Merchandise"}
                    </Badge>
                  </td>
                  <td>{formatRupiah(p.hargaDasar)}</td>
                  <td><StockBar stok={p.stok} /></td>
                  <td className="data-table__sub">
                    {p.tipeProduk === "SUPPLEMENT" ? (
                      <SupplementInfo p={p as Supplement} />
                    ) : (
                      <MerchandiseInfo p={p as Merchandise} />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      {modalOpen && (
        <ProductFormModal
          type={modalOpen}
          onClose={() => setModalOpen(null)}
          onSaved={() => {
            setModalOpen(null);
            products.reload();
          }}
        />
      )}
    </div>
  );
}

function SupplementInfo({ p }: { p: Supplement }) {
  return (
    <span>
      {p.jenis} &middot; {p.beratGram}g
      {p.tanggalKadaluarsa && <> &middot; exp. {formatDate(p.tanggalKadaluarsa)}</>}
    </span>
  );
}

function MerchandiseInfo({ p }: { p: Merchandise }) {
  return <span>{p.ukuran} &middot; {p.warna} &middot; {p.kategori}</span>;
}
