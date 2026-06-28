package com.ironbase.model;

/**
 * Interface Purchasable.
 * Kontrak untuk setiap entitas yang dapat "dibeli" / masuk ke keranjang kasir.
 * Diimplementasikan oleh PhysicalProduct (dan turunannya: Supplement, Merchandise)
 * serta MembershipPlan.
 *
 * Interface ini adalah kunci penerapan Polymorphism: Transaction.items
 * bertipe List<Purchasable> sehingga dapat menampung objek berbeda tipe
 * secara seragam.
 */
public interface Purchasable {

    /**
     * Menghitung harga final item ini (termasuk diskon jika ada).
     */
    double calculatePrice();

    /**
     * Menghasilkan representasi teks untuk baris struk transaksi.
     */
    String generateReceipt();

    /**
     * Nama item yang ditampilkan di struk / UI kasir.
     */
    String getNamaItem();

    /**
     * Harga dasar / harga satuan sebelum diskon.
     */
    double getHarga();
}
