import type { ItemType } from "./product";

export interface TransactionItem {
  id: number;
  itemType: ItemType;
  physicalProductId: number | null;
  membershipPlanId: number | null;
  namaItemSnapshot: string;
  hargaSatuanSnapshot: number;
  quantity: number;
  subtotal: number;
}

export interface Transaction {
  id: number;
  idTransaksi: string;
  tanggalWaktu: string;
  kasir: { id: number; nama: string };
  member: { id: number; nama: string } | null;
  items: TransactionItem[];
  metodePembayaran: "CASH" | "QRIS" | null;
  status: "PENDING" | "SELESAI" | "DIBATALKAN";
}

// ---- Request payloads ----

export interface TransactionItemRequest {
  itemType: ItemType;
  itemId: number;
  quantity: number;
}

export interface CreateTransactionRequest {
  staffId: number;
  memberId: number | null;
  items: TransactionItemRequest[];
}

export interface CheckoutRequest {
  metodePembayaran: "CASH" | "QRIS";
}

/**
 * CartLine - representasi baris keranjang di UI sebelum dikirim ke backend.
 * `data` menampung objek Purchasable asli (Supplement | Merchandise | MembershipPlan)
 * sehingga UI dapat menampilkan nama & harga sambil tetap polymorphic.
 */
export interface CartLine {
  itemType: ItemType;
  itemId: number;
  namaItem: string;
  harga: number;
  quantity: number;
}
