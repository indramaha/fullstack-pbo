// Tipe yang selaras dengan hierarki abstract class User di backend Java
// (User -> GymMember, Staff). Discriminated union lewat field `role`
// merepresentasikan konsep polymorphism di sisi TypeScript.

export interface BaseUser {
  id: number;
  nama: string;
  noTelp: string;
  email: string;
}

export interface GymMember extends BaseUser {
  role: "MEMBER";
  statusAktif: boolean;
  tanggalMulaiMembership: string; // ISO date
  tanggalBerakhirMembership: string | null;
  jenisMembership: string;
}

export interface Staff extends BaseUser {
  role: string; // "ADMIN" | "KASIR" (nilai dinamis dari getRole())
  shiftKerja: string;
  gaji: number;
  posisi: string;
}

export type User = GymMember | Staff;

// ---- Request payloads ----

export interface CreateGymMemberRequest {
  nama: string;
  noTelp: string;
  email: string;
  password: string;
  jenisMembership: string;
}

export interface CreateStaffRequest {
  nama: string;
  noTelp: string;
  email: string;
  password: string;
  posisi: string;
  shiftKerja: string;
  gaji: number;
}

export interface PerpanjangMembershipRequest {
  bulan: number;
}
