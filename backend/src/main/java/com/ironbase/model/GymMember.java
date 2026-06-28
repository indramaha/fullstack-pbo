package com.ironbase.model;

import com.fasterxml.jackson.annotation.JsonTypeName;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

/**
 * GymMember - subclass dari User (Inheritance).
 * Merepresentasikan member gym yang memiliki status membership.
 */
@Entity
@Table(name = "gym_members")
@JsonTypeName("MEMBER")
@Getter
@Setter
@NoArgsConstructor
public class GymMember extends User {

    @Column(name = "status_aktif", nullable = false)
    private boolean statusAktif;

    @Column(name = "tanggal_mulai_membership")
    private LocalDate tanggalMulaiMembership;

    @Column(name = "tanggal_berakhir_membership")
    private LocalDate tanggalBerakhirMembership;

    @Column(name = "jenis_membership")
    private String jenisMembership;

    public GymMember(String nama, String noTelp, String email, String password, String jenisMembership) {
        super(null, nama, noTelp, email, password);
        this.jenisMembership = jenisMembership;
        this.tanggalMulaiMembership = LocalDate.now();
        this.statusAktif = false; // aktif setelah pembayaran pertama
    }

    /**
     * Memperpanjang membership sejumlah bulan tertentu.
     * Jika membership masih aktif, durasi ditambahkan dari tanggal berakhir saat ini.
     * Jika sudah kadaluarsa, durasi dihitung mulai dari hari ini.
     */
    public void perpanjangMembership(int bulan) {
        LocalDate basis = (tanggalBerakhirMembership != null && isMemberAktif())
                ? tanggalBerakhirMembership
                : LocalDate.now();
        this.tanggalBerakhirMembership = basis.plusMonths(bulan);
        this.statusAktif = true;
    }

    public boolean isMemberAktif() {
        return statusAktif
                && tanggalBerakhirMembership != null
                && !tanggalBerakhirMembership.isBefore(LocalDate.now());
    }

    @Override
    public String getRole() {
        return "MEMBER";
    }
}
