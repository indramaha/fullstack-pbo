import { useMemo, useState } from "react";
import { PageHeader, Card, Button, Badge, EmptyState } from "../components/common/Common";
import { useFetch } from "../hooks/useFetch";
import { inventoryApi } from "../api/inventoryApi";
import { membershipPlanApi } from "../api/membershipPlanApi";
import { staffApi } from "../api/staffApi";
import { memberApi } from "../api/memberApi";
import { transactionApi } from "../api/transactionApi";
import { formatRupiah } from "../utils/format";
import type { CartLine } from "../types/transaction";
import type { ItemType } from "../types/product";
import "./POSPage.css";

type CatalogTab = "SUPPLEMENT" | "MERCHANDISE" | "MEMBERSHIP_PLAN";

export default function POSPage() {
  const products = useFetch(inventoryApi.getAllProducts);
  const plans = useFetch(membershipPlanApi.getAll);
  const staffList = useFetch(staffApi.getAll);
  const members = useFetch(memberApi.getAll);

  const [tab, setTab] = useState<CatalogTab>("SUPPLEMENT");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [staffId, setStaffId] = useState<number | "">("");
  const [memberId, setMemberId] = useState<number | "">("");
  const [paymentMethod, setPaymentMethod] = useState<"CASH" | "QRIS">("CASH");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const catalogItems = useMemo(() => {
    if (tab === "MEMBERSHIP_PLAN") return plans.data ?? [];
    return (products.data ?? []).filter((p) => p.tipeProduk === tab);
  }, [tab, products.data, plans.data]);

  const total = useMemo(() => cart.reduce((sum, c) => sum + c.harga * c.quantity, 0), [cart]);

  function addToCart(itemType: ItemType, itemId: number, namaItem: string, harga: number) {
    setCart((prev) => {
      const existing = prev.find((c) => c.itemType === itemType && c.itemId === itemId);
      if (existing) {
        return prev.map((c) =>
          c.itemType === itemType && c.itemId === itemId ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { itemType, itemId, namaItem, harga, quantity: 1 }];
    });
  }

  function updateQty(itemType: ItemType, itemId: number, delta: number) {
    setCart((prev) =>
      prev
        .map((c) =>
          c.itemType === itemType && c.itemId === itemId
            ? { ...c, quantity: Math.max(0, c.quantity + delta) }
            : c
        )
        .filter((c) => c.quantity > 0)
    );
  }

  function clearCart() {
    setCart([]);
    setSuccessMsg(null);
    setError(null);
  }

  async function handleCheckout() {
    if (!staffId) {
      setError("Pilih kasir yang bertugas terlebih dahulu");
      return;
    }
    if (cart.length === 0) {
      setError("Keranjang masih kosong");
      return;
    }

    setProcessing(true);
    setError(null);
    try {
      const transaction = await transactionApi.create({
        staffId: Number(staffId),
        memberId: memberId ? Number(memberId) : null,
        items: cart.map((c) => ({ itemType: c.itemType, itemId: c.itemId, quantity: c.quantity })),
      });

      await transactionApi.checkout(transaction.id, { metodePembayaran: paymentMethod });

      setSuccessMsg(`Transaksi ${transaction.idTransaksi} berhasil diselesaikan.`);
      setCart([]);
      products.reload();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Point of Sale"
        title="Kasir"
        description="Keranjang dapat menampung Suplemen, Merchandise, dan Paket Membership sekaligus — dicampur dalam satu transaksi."
      />

      <div className="pos-layout">
        {/* ---- Catalog ---- */}
        <Card padded={false} className="pos-catalog">
          <div className="pos-catalog__tabs">
            {(["SUPPLEMENT", "MERCHANDISE", "MEMBERSHIP_PLAN"] as CatalogTab[]).map((t) => (
              <button
                key={t}
                className={`pos-catalog__tab ${tab === t ? "pos-catalog__tab--active" : ""}`}
                onClick={() => setTab(t)}
              >
                {t === "SUPPLEMENT" ? "Suplemen" : t === "MERCHANDISE" ? "Merchandise" : "Membership"}
              </button>
            ))}
          </div>

          <div className="pos-catalog__grid">
            {catalogItems.length === 0 ? (
              <EmptyState title="Tidak ada item" description="Belum ada data pada kategori ini." />
            ) : (
              catalogItems.map((item: any) => {
                const isPlan = tab === "MEMBERSHIP_PLAN";
                const itemType: ItemType = isPlan ? "MEMBERSHIP_PLAN" : tab;
                const nama = isPlan ? item.namaPlan : item.namaBarang;
                const harga = isPlan
                  ? item.hargaPaket - (item.hargaPaket * item.diskonPersen) / 100
                  : item.hargaDasar;
                const disabled = !isPlan && item.stok === 0;

                return (
                  <button
                    key={item.id}
                    className="pos-item"
                    disabled={disabled}
                    onClick={() => addToCart(itemType, item.id, nama, harga)}
                  >
                    <span className="pos-item__name">{nama}</span>
                    <span className="pos-item__price">{formatRupiah(harga)}</span>
                    {!isPlan && (
                      <Badge tone={item.stok === 0 ? "accent" : item.stok <= 5 ? "amber" : "neutral"}>
                        {item.stok === 0 ? "Stok habis" : `${item.stok} unit`}
                      </Badge>
                    )}
                    {isPlan && <Badge tone="mint">{item.durasiBulan} bln</Badge>}
                  </button>
                );
              })
            )}
          </div>
        </Card>

        {/* ---- Cart ---- */}
        <Card className="pos-cart">
          <h3 style={{ fontSize: 15, marginBottom: 14 }}>Keranjang</h3>

          <div className="form-field" style={{ marginBottom: 10 }}>
            <label>Kasir Bertugas</label>
            <select value={staffId} onChange={(e) => setStaffId(e.target.value ? Number(e.target.value) : "")}>
              <option value="">— Pilih kasir —</option>
              {(staffList.data ?? []).map((s) => (
                <option key={s.id} value={s.id}>{s.nama} ({s.posisi})</option>
              ))}
            </select>
          </div>

          <div className="form-field" style={{ marginBottom: 16 }}>
            <label>Member (opsional)</label>
            <select value={memberId} onChange={(e) => setMemberId(e.target.value ? Number(e.target.value) : "")}>
              <option value="">— Non-member —</option>
              {(members.data ?? []).map((m) => (
                <option key={m.id} value={m.id}>{m.nama}</option>
              ))}
            </select>
          </div>

          {cart.length === 0 ? (
            <EmptyState title="Keranjang kosong" description="Pilih item dari katalog di sebelah kiri." />
          ) : (
            <div className="pos-cart__lines">
              {cart.map((line) => (
                <div key={`${line.itemType}-${line.itemId}`} className="pos-cart__line">
                  <div>
                    <div className="pos-cart__line-name">{line.namaItem}</div>
                    <div className="data-table__sub">{formatRupiah(line.harga)}</div>
                  </div>
                  <div className="pos-cart__qty">
                    <button onClick={() => updateQty(line.itemType, line.itemId, -1)}>−</button>
                    <span>{line.quantity}</span>
                    <button onClick={() => updateQty(line.itemType, line.itemId, 1)}>+</button>
                  </div>
                  <div className="pos-cart__line-subtotal">{formatRupiah(line.harga * line.quantity)}</div>
                </div>
              ))}
            </div>
          )}

          <div className="pos-cart__total">
            <span>Total</span>
            <strong>{formatRupiah(total)}</strong>
          </div>

          <div className="form-field" style={{ marginBottom: 12 }}>
            <label>Metode Pembayaran</label>
            <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value as "CASH" | "QRIS")}>
              <option value="CASH">Cash</option>
              <option value="QRIS">QRIS</option>
            </select>
          </div>

          {error && <div className="alert alert--error">{error}</div>}
          {successMsg && <div className="alert alert--success">{successMsg}</div>}

          <div style={{ display: "flex", gap: 8 }}>
            <Button variant="ghost" onClick={clearCart} disabled={cart.length === 0}>Kosongkan</Button>
            <Button variant="primary" fullWidth onClick={handleCheckout} disabled={processing || cart.length === 0}>
              {processing ? "Memproses..." : "Selesaikan Transaksi"}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
