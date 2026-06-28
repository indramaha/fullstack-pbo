import { useState } from "react";
import { staffApi } from "../../api/staffApi";
import { Button } from "./Common";
import "./Modal.css";

export default function StaffFormModal({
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
  const [posisi, setPosisi] = useState("KASIR");
  const [shiftKerja, setShiftKerja] = useState("PAGI");
  const [gaji, setGaji] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await staffApi.create({ nama, noTelp, email, password, posisi, shiftKerja, gaji });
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
          <h3>Tambah Staf</h3>
          <button className="modal__close" onClick={onClose}>&times;</button>
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div className="alert alert--error">{error}</div>}

          <div className="form-grid">
            <div className="form-field form-field--full">
              <label>Nama Lengkap</label>
              <input value={nama} onChange={(e) => setNama(e.target.value)} required placeholder="Siti Aminah" />
            </div>
            <div className="form-field">
              <label>No. Telepon</label>
              <input value={noTelp} onChange={(e) => setNoTelp(e.target.value)} required />
            </div>
            <div className="form-field">
              <label>Posisi</label>
              <select value={posisi} onChange={(e) => setPosisi(e.target.value)}>
                <option value="ADMIN">Admin</option>
                <option value="KASIR">Kasir</option>
              </select>
            </div>
            <div className="form-field">
              <label>Shift Kerja</label>
              <select value={shiftKerja} onChange={(e) => setShiftKerja(e.target.value)}>
                <option value="PAGI">Pagi</option>
                <option value="SIANG">Siang</option>
                <option value="MALAM">Malam</option>
              </select>
            </div>
            <div className="form-field">
              <label>Gaji (Rp)</label>
              <input type="number" min={0} value={gaji} onChange={(e) => setGaji(Number(e.target.value))} required />
            </div>
            <div className="form-field form-field--full">
              <label>Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="form-field form-field--full">
              <label>Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
          </div>

          <div className="form-actions">
            <Button variant="ghost" onClick={onClose}>Batal</Button>
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? "Menyimpan..." : "Simpan Staf"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
