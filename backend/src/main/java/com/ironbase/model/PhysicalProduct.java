package com.ironbase.model;

import com.fasterxml.jackson.annotation.JsonTypeInfo;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * PhysicalProduct - abstract superclass untuk seluruh produk fisik di gym
 * (suplemen, merchandise, dsb).
 * Mengimplementasikan interface Purchasable sehingga setiap turunannya
 * otomatis dapat dimasukkan ke keranjang transaksi (List&lt;Purchasable&gt;).
 *
 * Strategi inheritance: JOINED, sama seperti User.
 */
@Entity
@Table(name = "physical_products")
@Inheritance(strategy = InheritanceType.JOINED)
@JsonTypeInfo(use = JsonTypeInfo.Id.NAME, include = JsonTypeInfo.As.PROPERTY, property = "tipeProduk")
@Getter
@Setter
@NoArgsConstructor
public abstract class PhysicalProduct implements Purchasable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    protected Long id;

    @NotBlank(message = "Kode barang wajib diisi")
    @Column(name = "kode_barang", nullable = false, unique = true)
    protected String kodeBarang;

    @NotBlank(message = "Nama barang wajib diisi")
    @Column(name = "nama_barang", nullable = false)
    protected String namaBarang;

    @PositiveOrZero(message = "Stok tidak boleh negatif")
    @Column(nullable = false)
    protected int stok;

    @PositiveOrZero(message = "Harga dasar tidak boleh negatif")
    @Column(name = "harga_dasar", nullable = false)
    protected double hargaDasar;

    protected PhysicalProduct(String kodeBarang, String namaBarang, int stok, double hargaDasar) {
        this.kodeBarang = kodeBarang;
        this.namaBarang = namaBarang;
        this.stok = stok;
        this.hargaDasar = hargaDasar;
    }

    public void tambahStok(int jumlah) {
        if (jumlah > 0) {
            this.stok += jumlah;
        }
    }

    /**
     * Mengurangi stok sejumlah `jumlah`. Mengembalikan false jika stok tidak cukup
     * (transaksi harus ditolak oleh service layer).
     */
    public boolean kurangiStok(int jumlah) {
        if (jumlah <= 0 || jumlah > this.stok) {
            return false;
        }
        this.stok -= jumlah;
        return true;
    }

    public boolean isStokTersedia() {
        return this.stok > 0;
    }

    @Override
    public double calculatePrice() {
        return hargaDasar;
    }

    @Override
    public String generateReceipt() {
        return String.format("%-25s x1   Rp%,.0f", namaBarang, calculatePrice());
    }

    @Override
    public String getNamaItem() {
        return namaBarang;
    }

    @Override
    public double getHarga() {
        return hargaDasar;
    }
}
