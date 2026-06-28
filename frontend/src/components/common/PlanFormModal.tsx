import { useState } from "react";
import { membershipPlanApi } from "../../api/membershipPlanApi";
import { Button } from "./Common";
import "./Modal.css";

export default function PlanFormModal({
  onClose,
  onSaved,
}: {
  onClose: () => void;
  onSaved: () => void;
}) {
  const [idPlan, setIdPlan] = useState("");
  const [namaPlan, setNamaPlan] = useState("");
  const [durasiBulan, setDurasiBulan] = useState(1);
  const [hargaPaket, setHargaPaket] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await membershipPlanApi.create({ idPlan, namaPlan, durasiBulan, hargaPaket });
      onSaved();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h3>Buat Paket Membership</h3>
          <button className="modal__close" onClick={onClose}>&times;</button>
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div className="alert alert--error">{error}</div>}

          <div className="form-grid">
            <div className="form-field">
              <label>ID Plan</label>
              <input value={idPlan} onChange={(e) => setIdPlan(e.target.value)} required placeholder="PLAN-GOLD" />
            </div>
            <div className="form-field">
              <label>Nama Paket</label>
              <input value={namaPlan} onChange={(e) => setNamaPlan(e.target.value)} required placeholder="Gold Membership" />
            </div>
            <div className="form-field">
              <label>Durasi (bulan)</label>
              <input type="number" min={1} value={durasiBulan} onChange={(e) => setDurasiBulan(Number(e.target.value))} required />
            </div>
            <div className="form-field">
              <label>Harga Paket (Rp)</label>
              <input type="number" min={0} value={hargaPaket} onChange={(e) => setHargaPaket(Number(e.target.value))} required />
            </div>
          </div>

          <div className="form-actions">
            <Button variant="ghost" onClick={onClose}>Batal</Button>
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? "Menyimpan..." : "Simpan Paket"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
