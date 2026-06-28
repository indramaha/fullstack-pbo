package com.ironbase.repository;

import com.ironbase.model.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    Optional<Transaction> findByIdTransaksi(String idTransaksi);
    List<Transaction> findByKasirId(Long staffId);
    List<Transaction> findByMemberId(Long memberId);
    List<Transaction> findByStatus(String status);
}
