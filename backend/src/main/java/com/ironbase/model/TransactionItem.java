package com.ironbase.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * TransactionItem - kelas penghubung persistensi untuk menyimpan baris item
 * di dalam sebuah Transaction.
 *
 * Catatan desain: JPA/relational database tidak dapat memetakan kolom
 * langsung ke tipe interface (Purchasable). Karena itu, setiap item transaksi
 * disimpan dengan referensi ke salah satu sumber (physicalProductId ATAU
 * membershipPlanId) beserta tipe & snapshot harga saat transaksi terjadi.
 *
 * Di level LOGIKA APLIKASI (service layer), baris-baris ini tetap direkonstruksi
 * dan diperlakukan secara polymorphic sebagai List&lt;Purchasable&gt; — sehingga
 * konsep Polymorphism pada Transaction.items tetap terwujud di kode Java,
 * sementara penyimpanannya tetap valid secara relasional.
 */
@Entity
@Table(name = "transaction_items")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TransactionItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "transaction_id", nullable = false)
    private Transaction transaction;

    /** Tipe sumber item: "SUPPLEMENT", "MERCHANDISE", atau "MEMBERSHIP_PLAN". */
    @Column(name = "item_type", nullable = false)
    private String itemType;

    /** ID referensi ke PhysicalProduct (jika item_type = SUPPLEMENT/MERCHANDISE). */
    @Column(name = "physical_product_id")
    private Long physicalProductId;

    /** ID referensi ke MembershipPlan (jika item_type = MEMBERSHIP_PLAN). */
    @Column(name = "membership_plan_id")
    private Long membershipPlanId;

    @Column(name = "nama_item_snapshot", nullable = false)
    private String namaItemSnapshot;

    @Column(name = "harga_satuan_snapshot", nullable = false)
    private double hargaSatuanSnapshot;

    @Column(nullable = false)
    private int quantity;

    /** Total = hargaSatuanSnapshot * quantity, dihitung saat item ditambahkan. */
    @Column(name = "subtotal", nullable = false)
    private double subtotal;

    public TransactionItem(Transaction transaction, Purchasable item, int quantity) {
        this.transaction = transaction;
        this.namaItemSnapshot = item.getNamaItem();
        this.hargaSatuanSnapshot = item.calculatePrice();
        this.quantity = quantity;
        this.subtotal = this.hargaSatuanSnapshot * quantity;

        if (item instanceof Supplement || item instanceof Merchandise) {
            this.physicalProductId = ((PhysicalProduct) item).getId();
            this.itemType = (item instanceof Supplement) ? "SUPPLEMENT" : "MERCHANDISE";
        } else if (item instanceof MembershipPlan) {
            this.membershipPlanId = ((MembershipPlan) item).getId();
            this.itemType = "MEMBERSHIP_PLAN";
        }
    }
}
