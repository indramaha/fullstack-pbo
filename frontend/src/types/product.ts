// Tipe yang selaras dengan interface Purchasable di backend Java.
// `tipeProduk` / `itemType` adalah discriminant field yang merepresentasikan
// Polymorphism: satu union type bisa berupa Supplement, Merchandise, ATAU
// MembershipPlan, persis seperti List<Purchasable> di Java.

export interface PhysicalProductBase {
  id: number;
  kodeBarang: string;
  namaBarang: string;
  stok: number;
  hargaDasar: number;
}

export interface Supplement extends PhysicalProductBase {
  tipeProduk: "SUPPLEMENT";
  tanggalKadaluarsa: string | null;
  beratGram: number;
  jenis: string;
}

export interface Merchandise extends PhysicalProductBase {
  tipeProduk: "MERCHANDISE";
  ukuran: string;
  warna: string;
  kategori: string;
}

export type PhysicalProduct = Supplement | Merchandise;

export interface MembershipPlan {
  id: number;
  idPlan: string;
  namaPlan: string;
  durasiBulan: number;
  hargaPaket: number;
  diskonPersen: number;
}

/**
 * Purchasable - union type yang merepresentasikan interface Purchasable.
 * Sama seperti di Java, sebuah array Purchasable[] dapat berisi campuran
 * Supplement, Merchandise, dan MembershipPlan sekaligus.
 */
export type Purchasable = Supplement | Merchandise | MembershipPlan;

export type ItemType = "SUPPLEMENT" | "MERCHANDISE" | "MEMBERSHIP_PLAN";

// ---- Request payloads ----

export interface CreateSupplementRequest {
  kodeBarang: string;
  namaBarang: string;
  stok: number;
  hargaDasar: number;
  tanggalKadaluarsa: string | null;
  beratGram: number;
  jenis: string;
}

export interface CreateMerchandiseRequest {
  kodeBarang: string;
  namaBarang: string;
  stok: number;
  hargaDasar: number;
  ukuran: string;
  warna: string;
  kategori: string;
}

export interface CreateMembershipPlanRequest {
  idPlan: string;
  namaPlan: string;
  durasiBulan: number;
  hargaPaket: number;
}
