package com.ironbase.model;

import com.fasterxml.jackson.annotation.JsonTypeName;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

/**
 * Supplement - subclass dari PhysicalProduct (Inheritance).
 * Contoh: whey protein, creatine, BCAA.
 */
@Entity
@Table(name = "supplements")
@JsonTypeName("SUPPLEMENT")
@Getter
@Setter
@NoArgsConstructor
public class Supplement extends PhysicalProduct {

    @Column(name = "tanggal_kadaluarsa")
    private LocalDate tanggalKadaluarsa;

    @Column(name = "berat_gram")
    private int beratGram;

    /** Contoh: "PROTEIN", "PRE_WORKOUT", "VITAMIN", dll. */
    private String jenis;

    public Supplement(String kodeBarang, String namaBarang, int stok, double hargaDasar,
                       LocalDate tanggalKadaluarsa, int beratGram, String jenis) {
        super(kodeBarang, namaBarang, stok, hargaDasar);
        this.tanggalKadaluarsa = tanggalKadaluarsa;
        this.beratGram = beratGram;
        this.jenis = jenis;
    }

    public boolean isKadaluarsa() {
        return tanggalKadaluarsa != null && tanggalKadaluarsa.isBefore(LocalDate.now());
    }

    @Override
    public String generateReceipt() {
        return String.format("%-25s [%s] x1   Rp%,.0f", namaBarang, jenis, calculatePrice());
    }
}
