import { useEffect, useState } from "react";
import { memberApi } from "../../api/memberApi";
import { membershipPlanApi } from "../../api/membershipPlanApi";
import { Button } from "./Common";
import "./Modal.css";

export default function MemberFormModal({
  onClose,
  onSaved,
}: {
  onClose: () => void;
  onSaved: () => void;
}) {
  const [nama, setNama] = useState("");
  const [noTelp, setNoTelp] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [jenisMembership, setJenisMembership] = useState("");
  const [plans, setPlans] = useState<{ id: number; namaPlan: string }[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    membershipPlanApi.getAll().then((data) => {
      setPlans(data);
      if (data.length > 0) setJenisMembership(data[0].namaPlan);
    }).catch(() => {
      // fallback: kosong, biarkan user input manual
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await memberApi.create({ nama, noTelp, email, password, jenisMembership });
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
          <h3>Daftarkan Member Baru</h3>
          <button className="modal__close" onClick={onClose}>&times;</button>
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div className="alert alert--error">{error}</div>}

          <div className="form-grid">
            <div className="form-field form-field--full">
              <label>Nama Lengkap</label>
              <input value={nama} onChange={(e) => setNama(e.target.value)} required placeholder="Budi Santoso" />
            </div>
            <div className="form-field">
              <label>No. Telepon</label>
              <input value={noTelp} onChange={(e) => setNoTelp(e.target.value)} required placeholder="0812xxxxxxx" />
            </div>
            <div className="form-field">
              <label>Jenis Membership</label>
              {plans.length > 0 ? (
                <select value={jenisMembership} onChange={(e) => setJenisMembership(e.target.value)}>
                  {plans.map((p) => (
                    <option key={p.id} value={p.namaPlan}>{p.namaPlan}</option>
                  ))}
                </select>
              ) : (
                <input
                  value={jenisMembership}
                  onChange={(e) => setJenisMembership(e.target.value)}
                  placeholder="Contoh: Silver, Gold, Platinum"
                />
              )}
            </div>
            <div className="form-field form-field--full">
              <label>Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="budi@email.com" />
            </div>
            <div className="form-field form-field--full">
              <label>Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
          </div>

          <div className="form-actions">
            <Button variant="ghost" onClick={onClose}>Batal</Button>
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? "Menyimpan..." : "Daftarkan"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
