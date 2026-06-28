import { useState } from "react";
import { PageHeader, Card, Badge, EmptyState, Button } from "../components/common/Common";
import { useFetch } from "../hooks/useFetch";
import { transactionApi } from "../api/transactionApi";
import { formatRupiah, formatDateTime } from "../utils/format";
import type { Transaction } from "../types/transaction";
import "./TransactionsPage.css";

export default function TransactionsPage() {
  const transactions = useFetch(transactionApi.getAll);
  const [selected, setSelected] = useState<Transaction | null>(null);

  return (
    <div>
      <PageHeader
        eyebrow="Riwayat"
        title="Transaksi"
        description="Seluruh transaksi kasir, mencakup pembelian produk fisik maupun paket membership."
      />

      <div style={{ display: "grid", gridTemplateColumns: selected ? "1.4fr 1fr" : "1fr", gap: 16 }}>
        <Card padded={false}>
          {(transactions.data ?? []).length === 0 ? (
            <EmptyState title="Belum ada transaksi" description="Transaksi akan tercatat setelah diselesaikan dari halaman Kasir." />
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID Transaksi</th>
                  <th>Kasir</th>
                  <th>Member</th>
                  <th>Metode</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {transactions.data!.map((t) => {
                  const total = (t.items ?? []).reduce((s, i) => s + i.subtotal, 0);
                  return (
                    <tr key={t.id}>
                      <td className="data-table__name">{t.idTransaksi}</td>
                      <td>{t.kasir?.nama ?? "-"}</td>
                      <td>{t.member?.nama ?? <span className="data-table__sub">Non-member</span>}</td>
                      <td>{t.metodePembayaran ?? "-"}</td>
                      <td>{formatRupiah(total)}</td>
                      <td><Badge tone={t.status === "SELESAI" ? "mint" : "amber"}>{t.status}</Badge></td>
                      <td>
                        <Button variant="ghost" onClick={() => setSelected(t)}>Detail</Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </Card>

        {selected && (
          <Card className="receipt">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div className="data-table__sub">{selected.idTransaksi}</div>
                <h3 style={{ fontSize: 16, marginTop: 2 }}>Detail Struk</h3>
              </div>
              <button className="modal__close" onClick={() => setSelected(null)}>&times;</button>
            </div>

            <div className="receipt__meta">
              <div><span>Waktu</span><strong>{formatDateTime(selected.tanggalWaktu)}</strong></div>
              <div><span>Kasir</span><strong>{selected.kasir?.nama ?? "-"}</strong></div>
              <div><span>Member</span><strong>{selected.member?.nama ?? "Non-member"}</strong></div>
              <div><span>Pembayaran</span><strong>{selected.metodePembayaran ?? "-"}</strong></div>
            </div>

            <div className="receipt__items">
              {(selected.items ?? []).map((item) => (
                <div key={item.id} className="receipt__item">
                  <div>
                    <div className="data-table__name" style={{ fontSize: 13 }}>{item.namaItemSnapshot}</div>
                    <div className="data-table__sub">
                      {item.itemType === "SUPPLEMENT" ? "Suplemen" : item.itemType === "MERCHANDISE" ? "Merchandise" : "Membership"} &middot; x{item.quantity}
                    </div>
                  </div>
                  <strong>{formatRupiah(item.subtotal)}</strong>
                </div>
              ))}
            </div>

            <div className="receipt__total">
              <span>Total</span>
<strong>{formatRupiah((selected.items ?? []).reduce((s, i) => s + i.subtotal, 0))}</strong>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
