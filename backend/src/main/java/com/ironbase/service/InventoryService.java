package com.ironbase.service;

import com.ironbase.dto.MerchandiseDto;
import com.ironbase.dto.SupplementDto;
import com.ironbase.exception.InvalidOperationException;
import com.ironbase.exception.ResourceNotFoundException;
import com.ironbase.model.Merchandise;
import com.ironbase.model.PhysicalProduct;
import com.ironbase.model.Supplement;
import com.ironbase.repository.MerchandiseRepository;
import com.ironbase.repository.PhysicalProductRepository;
import com.ironbase.repository.SupplementRepository;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * InventoryService merepresentasikan kelas Inventory pada class diagram:
 * mengelola koleksi PhysicalProduct (Supplement & Merchandise) dan
 * menyediakan operasi pencarian, penambahan, serta pembaruan stok.
 */
@Service
public class InventoryService {

    private final PhysicalProductRepository physicalProductRepository;
    private final SupplementRepository supplementRepository;
    private final MerchandiseRepository merchandiseRepository;

    public InventoryService(PhysicalProductRepository physicalProductRepository,
                             SupplementRepository supplementRepository,
                             MerchandiseRepository merchandiseRepository) {
        this.physicalProductRepository = physicalProductRepository;
        this.supplementRepository = supplementRepository;
        this.merchandiseRepository = merchandiseRepository;
    }

    // ---- Daftar produk (semua jenis, lewat polymorphism PhysicalProduct) ----
    public List<PhysicalProduct> getAllProduk() {
        return physicalProductRepository.findAll();
    }

    public PhysicalProduct cariProduk(Long id) {
        return physicalProductRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Produk dengan id " + id + " tidak ditemukan"));
    }

    public PhysicalProduct cariByKodeBarang(String kodeBarang) {
        return physicalProductRepository.findByKodeBarang(kodeBarang)
                .orElseThrow(() -> new ResourceNotFoundException("Produk dengan kode " + kodeBarang + " tidak ditemukan"));
    }

    public List<PhysicalProduct> getProdukStokRendah(int threshold) {
        return physicalProductRepository.findByStokLessThanEqual(threshold);
    }

    public PhysicalProduct updateStok(Long id, int jumlah) {
        PhysicalProduct produk = cariProduk(id);
        if (jumlah >= 0) {
            produk.tambahStok(jumlah);
        } else {
            boolean ok = produk.kurangiStok(-jumlah);
            if (!ok) {
                throw new InvalidOperationException("Stok tidak cukup untuk dikurangi sejumlah " + (-jumlah));
            }
        }
        return physicalProductRepository.save(produk);
    }

    public void hapusProduk(Long id) {
        if (!physicalProductRepository.existsById(id)) {
            throw new ResourceNotFoundException("Produk dengan id " + id + " tidak ditemukan");
        }
        physicalProductRepository.deleteById(id);
    }

    // ---- Supplement ----
    public List<Supplement> getAllSupplement() {
        return supplementRepository.findAll();
    }

    public Supplement tambahSupplement(SupplementDto dto) {
        Supplement supplement = new Supplement(
                dto.getKodeBarang(), dto.getNamaBarang(), dto.getStok(), dto.getHargaDasar(),
                dto.getTanggalKadaluarsa(), dto.getBeratGram(), dto.getJenis()
        );
        return supplementRepository.save(supplement);
    }

    // ---- Merchandise ----
    public List<Merchandise> getAllMerchandise() {
        return merchandiseRepository.findAll();
    }

    public Merchandise tambahMerchandise(MerchandiseDto dto) {
        Merchandise merchandise = new Merchandise(
                dto.getKodeBarang(), dto.getNamaBarang(), dto.getStok(), dto.getHargaDasar(),
                dto.getUkuran(), dto.getWarna(), dto.getKategori()
        );
        return merchandiseRepository.save(merchandise);
    }
}
