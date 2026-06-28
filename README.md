# IronBase — Gym & Inventory Management System

Proyek ini terdiri dari dua bagian:

```
ironbase/
├── backend/   → REST API (Java 17 + Spring Boot 3 + MySQL)
└── frontend/  → Dashboard (React 19 + TypeScript + Vite)
```

Struktur kelas pada backend mengikuti class diagram di laporan Tubes
(abstract class `User`, interface `Purchasable`, inheritance, dan
polymorphism pada `Transaction`).

---

## 1. Menjalankan Backend

### Prasyarat
- Java 17+
- Maven 3.9+
- MySQL 8 berjalan di `localhost:3306`

### Langkah

```bash
cd backend

# 1. Buat database (atau biarkan otomatis dibuat - lihat application.properties)
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS ironbase_db;"

# 2. Sesuaikan kredensial database jika perlu
#    src/main/resources/application.properties
#    spring.datasource.username=root
#    spring.datasource.password=

# 3. Jalankan
mvn spring-boot:run
```

API akan berjalan di **http://localhost:8080**, dengan prefix endpoint `/api`.
Skema tabel dibuat otomatis oleh Hibernate (`ddl-auto=update`).

### Endpoint Utama

| Method | Endpoint | Keterangan |
|---|---|---|
| GET/POST | `/api/members` | Data GymMember |
| PATCH | `/api/members/{id}/perpanjang` | Perpanjang membership |
| GET/POST | `/api/staff` | Data Staff |
| GET/POST | `/api/products` | Semua PhysicalProduct |
| GET/POST | `/api/products/supplements` | Supplement |
| GET/POST | `/api/products/merchandise` | Merchandise |
| GET/POST | `/api/membership-plans` | Paket membership |
| GET/POST | `/api/transactions` | Transaksi POS |
| POST | `/api/transactions/{id}/checkout` | Selesaikan pembayaran |
| GET | `/api/transactions/{id}/struk` | Cetak struk (text) |

---

## 2. Menjalankan Frontend

### Prasyarat
- Node.js 18+

### Langkah

```bash
cd frontend
npm install
npm run dev
```

Buka **http://localhost:5173**. Frontend mengarah ke backend di
`http://localhost:8080/api` (bisa diubah lewat file `.env` →
`VITE_API_BASE_URL`).

> Pastikan backend sudah berjalan lebih dulu agar dashboard dapat memuat data.

### Build untuk produksi

```bash
npm run build
```

Hasil build ada di folder `frontend/dist/`.

---

## 3. Pemetaan OOP ke Kode

| Konsep | Lokasi di Backend |
|---|---|
| Abstract Class | `model/User.java`, `model/PhysicalProduct.java` |
| Interface | `model/Purchasable.java` |
| Inheritance | `GymMember`/`Staff` extends `User`; `Supplement`/`Merchandise` extends `PhysicalProduct` |
| Polymorphism | `TransactionService.resolvePurchasable()` & `Transaction.tambahItem(Purchasable, int)` |
| Encapsulation | Seluruh atribut model bersifat `private`/`protected` dengan getter-setter (Lombok) |

Di sisi frontend, polymorphism direpresentasikan lewat TypeScript **union type**
`Purchasable` (lihat `src/types/product.ts`) yang dipakai di halaman Kasir
(`src/pages/POSPage.tsx`) untuk mencampur Suplemen, Merchandise, dan
Membership Plan dalam satu keranjang.
