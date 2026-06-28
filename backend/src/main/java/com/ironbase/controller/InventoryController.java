package com.ironbase.controller;

import com.ironbase.dto.MerchandiseDto;
import com.ironbase.dto.SupplementDto;
import com.ironbase.model.Merchandise;
import com.ironbase.model.PhysicalProduct;
import com.ironbase.model.Supplement;
import com.ironbase.service.InventoryService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/products")
public class InventoryController {

    private final InventoryService inventoryService;

    public InventoryController(InventoryService inventoryService) {
        this.inventoryService = inventoryService;
    }

    @GetMapping
    public List<PhysicalProduct> getAll() {
        return inventoryService.getAllProduk();
    }

    @GetMapping("/{id}")
    public PhysicalProduct getById(@PathVariable Long id) {
        return inventoryService.cariProduk(id);
    }

    @GetMapping("/kode/{kodeBarang}")
    public PhysicalProduct getByKode(@PathVariable String kodeBarang) {
        return inventoryService.cariByKodeBarang(kodeBarang);
    }

    @GetMapping("/low-stock")
    public List<PhysicalProduct> getLowStock(@RequestParam(defaultValue = "5") int threshold) {
        return inventoryService.getProdukStokRendah(threshold);
    }

    @PatchMapping("/{id}/stok")
    public PhysicalProduct updateStok(@PathVariable Long id, @RequestBody Map<String, Integer> body) {
        int jumlah = body.getOrDefault("jumlah", 0);
        return inventoryService.updateStok(id, jumlah);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        inventoryService.hapusProduk(id);
    }

    // ---- Supplement ----
    @GetMapping("/supplements")
    public List<Supplement> getAllSupplements() {
        return inventoryService.getAllSupplement();
    }

    @PostMapping("/supplements")
    @ResponseStatus(HttpStatus.CREATED)
    public Supplement createSupplement(@Valid @RequestBody SupplementDto dto) {
        return inventoryService.tambahSupplement(dto);
    }

    // ---- Merchandise ----
    @GetMapping("/merchandise")
    public List<Merchandise> getAllMerchandise() {
        return inventoryService.getAllMerchandise();
    }

    @PostMapping("/merchandise")
    @ResponseStatus(HttpStatus.CREATED)
    public Merchandise createMerchandise(@Valid @RequestBody MerchandiseDto dto) {
        return inventoryService.tambahMerchandise(dto);
    }
}
