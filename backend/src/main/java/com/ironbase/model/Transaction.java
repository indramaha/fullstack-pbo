package com.ironbase.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Transaction - kelas pusat sistem kasir (POS).
 *
 * Secara konseptual, atribut `items` bermakna List&lt;Purchasable&gt;:
 * satu transaksi dapat berisi campuran Supplement, Merchandise, dan
 * MembershipPlan sekaligus (Polymorphism). Secara teknis/persistensi,
 * koleksi ini disimpan via TransactionItem (lihat dokumentasi di kelas itu),
 * namun method-method di bawah tetap beroperasi pada level Purchasable.
 */
@Entity
@Table(name = "transactions")
@Getter
@Setter
@NoArgsConstructor
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "id_transaksi", nullable = false, unique = true)
    private String idTransaksi;

    @Column(name = "tanggal_waktu", nullable = false)
    private LocalDateTime tanggalWaktu;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "staff_id", nullable = false)
    private Staff kasir;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "gym_member_id")
    private GymMember member; // opsional: transaksi non-member juga valid

    @OneToMany(mappedBy = "transaction", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<TransactionItem> items = new ArrayList<>();

    /** "CASH" atau "QRIS". */
    @Column(name = "metode_pembayaran")
    private String metodePembayaran;

    /** "PENDING", "SELESAI", "DIBATALKAN". */
    @Column(nullable = false)
    private String status;

    public Transaction(String idTransaksi, Staff kasir, GymMember member) {
        this.idTransaksi = idTransaksi;
        this.kasir = kasir;
        this.member = member;
        this.tanggalWaktu = LocalDateTime.now();
        this.status = "PENDING";
        this.items = new ArrayList<>();
    }

    /**
     * Menambahkan item Purchasable ke keranjang transaksi.
     * Karena parameter bertipe interface Purchasable, method ini menerima
     * Supplement, Merchandise, ATAU MembershipPlan secara seragam (Polymorphism).
     */
    public void tambahItem(Purchasable item, int quantity) {
        this.items.add(new TransactionItem(this, item, quantity));
    }

    public void hapusItem(TransactionItem item) {
        this.items.remove(item);
        item.setTransaction(null);
    }

    public double hitungTotal() {
        return items.stream().mapToDouble(TransactionItem::getSubtotal).sum();
    }

    public void selesaikan(String metodePembayaran) {
        this.metodePembayaran = metodePembayaran;
        this.status = "SELESAI";
    }

    public String generateStruk() {
        StringBuilder sb = new StringBuilder();
        sb.append("=== STRUK IRONBASE ===\n");
        sb.append("No: ").append(idTransaksi).append("\n");
        sb.append("Tanggal: ").append(tanggalWaktu).append("\n");
        sb.append("Kasir: ").append(kasir != null ? kasir.getNama() : "-").append("\n");
        sb.append("-----------------------\n");
        for (TransactionItem ti : items) {
            sb.append(String.format("%-25s x%d   Rp%,.0f%n",
                    ti.getNamaItemSnapshot(), ti.getQuantity(), ti.getSubtotal()));
        }
        sb.append("-----------------------\n");
        sb.append(String.format("TOTAL: Rp%,.0f%n", hitungTotal()));
        sb.append("Metode: ").append(metodePembayaran != null ? metodePembayaran : "-").append("\n");
        return sb.toString();
    }
}
