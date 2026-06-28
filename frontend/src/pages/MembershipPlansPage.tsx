import { useState } from "react";
import { PageHeader, Card, Button, EmptyState, Badge } from "../components/common/Common";
import { useFetch } from "../hooks/useFetch";
import { membershipPlanApi } from "../api/membershipPlanApi";
import { formatRupiah } from "../utils/format";
import PlanFormModal from "../components/common/PlanFormModal";

export default function MembershipPlansPage() {
  const plans = useFetch(membershipPlanApi.getAll);
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <PageHeader
        eyebrow="Katalog"
        title="Paket Membership"
        description="Paket langganan gym yang dapat dibeli layaknya produk fisik di sistem kasir."
        action={<Button onClick={() => setShowForm(true)}>+ Buat Paket</Button>}
      />

      {(plans.data ?? []).length === 0 ? (
        <Card><EmptyState title="Belum ada paket" description="Buat paket membership pertama menggunakan tombol di atas." /></Card>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {plans.data!.map((p) => {
            const finalPrice = p.hargaPaket - (p.hargaPaket * p.diskonPersen) / 100;
            return (
              <Card key={p.id}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div className="data-table__sub" style={{ marginBottom: 4 }}>{p.idPlan}</div>
                    <h3 style={{ fontSize: 17 }}>{p.namaPlan}</h3>
                  </div>
                  {p.diskonPersen > 0 && <Badge tone="accent">-{p.diskonPersen}%</Badge>}
                </div>

                <div style={{ marginTop: 16 }}>
                  {p.diskonPersen > 0 && (
                    <div style={{ fontSize: 13, color: "var(--ink-soft)", textDecoration: "line-through" }}>
                      {formatRupiah(p.hargaPaket)}
                    </div>
                  )}
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700 }}>
                    {formatRupiah(finalPrice)}
                  </div>
                  <div className="data-table__sub">untuk {p.durasiBulan} bulan</div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {showForm && (
        <PlanFormModal
          onClose={() => setShowForm(false)}
          onSaved={() => {
            setShowForm(false);
            plans.reload();
          }}
        />
      )}
    </div>
  );
}
