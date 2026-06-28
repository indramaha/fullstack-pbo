import { useState } from "react";
import { inventoryApi } from "../../api/inventoryApi";
import { Button } from "./Common";
import "./Modal.css";

interface Props {
  type: "SUPPLEMENT" | "MERCHANDISE";
  onClose: () => void;
  onSaved: () => void;
}

export default function ProductFormModal({ type, onClose, onSaved }: Props) {
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [kodeBarang, setKodeBarang] = useState("");
  const [namaBarang, setNamaBarang] = useState("");
  const [stok, setStok] = useState(0);
  const [hargaDasar, setHargaDasar] = useState(0);

  // Supplement-only
  const [tanggalKadaluarsa, setTanggalKadaluarsa] = useState("");
  const [beratGram, setBeratGram] = useState(0);
  const [jenis, setJenis] = useState("PROTEIN");

  // Merchandise-only
  const [ukuran, setUkuran] = useState("M");
  const [warna, setWarna] = useState("");
  const [kategori, setKategori] = useState("APPAREL");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      if (type === "SUPPLEMENT") {
        await inventoryApi.createSupplement({
          kodeBarang,
          namaBarang,
          stok,
          hargaDasar,
          tanggalKadaluarsa: tanggalKadaluarsa || null,
          beratGram,
          jenis,
        });
      } else {
        await inventoryApi.createMerchandise({
          kodeBarang,
          namaBarang,
          stok,
          hargaDasar,
          ukuran,
          warna,
          kategori,
        });
      }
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
          <h3>{type === "SUPPLEMENT" ? "Tambah Suplemen" : "Tambah Merchandise"}</h3>
          <button className="modal__close" onClick={onClose}>&times;</button>
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div className="alert alert--error">{error}</div>}

          <div className="form-grid">
            <div className="form-field">
              <label>Kode Barang</label>
              <input value={kodeBarang} onChange={(e) => setKodeBarang(e.target.value)} required placeholder="SUP-001" />
            </div>
            <div className="form-field">
              <label>Nama Barang</label>
              <input value={namaBarang} onChange={(e) => setNamaBarang(e.target.value)} required placeholder="Whey Protein 1kg" />
            </div>
            <div className="form-field">
              <label>Stok Awal</label>
              <input type="number" min={0} value={stok} onChange={(e) => setStok(Number(e.target.value))} required />
            </div>
            <div className="form-field">
              <label>Harga Dasar (Rp)</label>
              <input type="number" min={0} value={hargaDasar} onChange={(e) => setHargaDasar(Number(e.target.value))} required />
            </div>

            {type === "SUPPLEMENT" ? (
              <>
                <div className="form-field">
                  <label>Jenis</label>
                  <select value={jenis} onChange={(e) => setJenis(e.target.value)}>
                    <option value="PROTEIN">Protein</option>
                    <option value="PRE_WORKOUT">Pre-Workout</option>
                    <option value="VITAMIN">Vitamin</option>
                    <option value="CREATINE">Creatine</option>
                  </select>
                </div>
                <div className="form-field">
                  <label>Berat (gram)</label>
                  <input type="number" min={0} value={beratGram} onChange={(e) => setBeratGram(Number(e.target.value))} />
                </div>
                <div className="form-field form-field--full">
                  <label>Tanggal Kadaluarsa</label>
                  <input type="date" value={tanggalKadaluarsa} onChange={(e) => setTanggalKadaluarsa(e.target.value)} />
                </div>
              </>
            ) : (
              <>
                <div className="form-field">
                  <label>Ukuran</label>
                  <select value={ukuran} onChange={(e) => setUkuran(e.target.value)}>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                  </select>
                </div>
                <div className="form-field">
                  <label>Warna</label>
                  <input value={warna} onChange={(e) => setWarna(e.target.value)} placeholder="Hitam" />
                </div>
                <div className="form-field form-field--full">
                  <label>Kategori</label>
                  <select value={kategori} onChange={(e) => setKategori(e.target.value)}>
                    <option value="APPAREL">Apparel</option>
                    <option value="ACCESSORY">Accessory</option>
                    <option value="BOTTLE">Botol Minum</option>
                  </select>
                </div>
              </>
            )}
          </div>

          <div className="form-actions">
            <Button variant="ghost" onClick={onClose}>Batal</Button>
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? "Menyimpan..." : "Simpan Produk"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
