package com.ironbase.model;

import com.fasterxml.jackson.annotation.JsonTypeName;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * MembershipPlan - mengimplementasikan Purchasable secara langsung
 * (bukan turunan PhysicalProduct, karena tidak punya stok fisik).
 * Membuktikan bahwa interface Purchasable dapat diimplementasikan
 * oleh kelas-kelas yang sama sekali tidak berkerabat (unrelated classes).
 */
@Entity
@Table(name = "membership_plans")
@JsonTypeName("MEMBERSHIP_PLAN")
@Getter
@Setter
@NoArgsConstructor
public class MembershipPlan implements Purchasable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "ID Plan wajib diisi")
    @Column(name = "id_plan", nullable = false, unique = true)
    private String idPlan;

    @NotBlank(message = "Nama plan wajib diisi")
    @Column(name = "nama_plan", nullable = false)
    private String namaPlan;

    @Positive(message = "Durasi harus lebih dari 0 bulan")
    @Column(name = "durasi_bulan", nullable = false)
    private int durasiBulan;

    @Positive(message = "Harga paket harus lebih dari 0")
    @Column(name = "harga_paket", nullable = false)
    private double hargaPaket;

    /** Diskon dalam persen, contoh: 10.0 berarti potongan 10%. */
    @Column(name = "diskon_persen")
    private double diskonPersen;

    public MembershipPlan(String idPlan, String namaPlan, int durasiBulan, double hargaPaket) {
        this.idPlan = idPlan;
        this.namaPlan = namaPlan;
        this.durasiBulan = durasiBulan;
        this.hargaPaket = hargaPaket;
        this.diskonPersen = 0.0;
    }

    public void setDiskon(double persen) {
        if (persen >= 0 && persen <= 100) {
            this.diskonPersen = persen;
        }
    }

    /**
     * Harga final paket setelah diskon (misalnya diskon member lama).
     */
    @Override
    public double calculatePrice() {
        return hargaPaket - (hargaPaket * diskonPersen / 100.0);
    }

    @Override
    public String generateReceipt() {
        return String.format("%-25s (%d bln) x1   Rp%,.0f", namaPlan, durasiBulan, calculatePrice());
    }

    @Override
    public String getNamaItem() {
        return namaPlan;
    }

    @Override
    public double getHarga() {
        return hargaPaket;
    }
}
