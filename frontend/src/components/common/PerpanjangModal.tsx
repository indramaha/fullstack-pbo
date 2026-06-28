import { useState } from "react";
import { memberApi } from "../../api/memberApi";
import { Button } from "./Common";
import type { GymMember } from "../../types/user";
import "./Modal.css";

export default function PerpanjangModal({
  member,
  onClose,
  onSaved,
}: {
  member: GymMember;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [bulan, setBulan] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await memberApi.perpanjang(member.id, { bulan });
      onSaved();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h3>Perpanjang Membership</h3>
          <button className="modal__close" onClick={onClose}>&times;</button>
        </div>

        <p style={{ fontSize: 13.5, color: "var(--ink-soft)", marginBottom: 16 }}>
          Memperpanjang membership untuk <strong style={{ color: "var(--ink)" }}>{member.nama}</strong>.
        </p>

        <form onSubmit={handleSubmit}>
          {error && <div className="alert alert--error">{error}</div>}

          <div className="form-field">
            <label>Durasi Perpanjangan (bulan)</label>
            <input
              type="number"
              min={1}
              value={bulan}
              onChange={(e) => setBulan(Number(e.target.value))}
              required
            />
          </div>

          <div className="form-actions">
            <Button variant="ghost" onClick={onClose}>Batal</Button>
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? "Memproses..." : "Perpanjang"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
