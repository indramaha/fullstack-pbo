package com.ironbase.model;

import com.fasterxml.jackson.annotation.JsonTypeName;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Staff - subclass dari User (Inheritance).
 * Merepresentasikan pegawai gym (Admin / Kasir).
 */
@Entity
@Table(name = "staff")
@JsonTypeName("STAFF")
@Getter
@Setter
@NoArgsConstructor
public class Staff extends User {

    @Column(name = "shift_kerja")
    private String shiftKerja;

    @Column(nullable = false)
    private double gaji;

    /**
     * Posisi staff, contoh: "ADMIN" atau "KASIR".
     * Menentukan getRole() secara dinamis.
     */
    @Column(nullable = false)
    private String posisi;

    public Staff(String nama, String noTelp, String email, String password,
                 String posisi, String shiftKerja, double gaji) {
        super(null, nama, noTelp, email, password);
        this.posisi = posisi;
        this.shiftKerja = shiftKerja;
        this.gaji = gaji;
    }

    /**
     * Memproses sebuah transaksi. Pada layer service, method ini
     * dipanggil saat staff (kasir) menyelesaikan transaksi POS.
     * Di-overload secara logis lewat TransactionService, namun
     * tetap menjadi tanggung jawab konseptual kelas Staff.
     */
    public void prosesTransaksi(Transaction transaction) {
        transaction.setKasir(this);
    }

    @Override
    public String getRole() {
        return posisi != null ? posisi.toUpperCase() : "STAFF";
    }
}
