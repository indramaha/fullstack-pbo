package com.ironbase.repository;

import com.ironbase.model.PhysicalProduct;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PhysicalProductRepository extends JpaRepository<PhysicalProduct, Long> {
    Optional<PhysicalProduct> findByKodeBarang(String kodeBarang);
    List<PhysicalProduct> findByStokLessThanEqual(int threshold);
}
