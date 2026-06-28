package com.ironbase.model;

import com.fasterxml.jackson.annotation.JsonTypeName;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Merchandise - subclass dari PhysicalProduct (Inheritance).
 * Contoh: kaos, botol minum, topi gym.
 */
@Entity
@Table(name = "merchandise")
@JsonTypeName("MERCHANDISE")
@Getter
@Setter
@NoArgsConstructor
public class Merchandise extends PhysicalProduct {

    /** Contoh: "S", "M", "L", "XL". */
    private String ukuran;

    private String warna;

    /** Contoh: "APPAREL", "ACCESSORY", "BOTTLE". */
    private String kategori;

    public Merchandise(String kodeBarang, String namaBarang, int stok, double hargaDasar,
                        String ukuran, String warna, String kategori) {
        super(kodeBarang, namaBarang, stok, hargaDasar);
        this.ukuran = ukuran;
        this.warna = warna;
        this.kategori = kategori;
    }

    @Override
    public String generateReceipt() {
        return String.format("%-25s (%s/%s) x1   Rp%,.0f", namaBarang, ukuran, warna, calculatePrice());
    }
}
