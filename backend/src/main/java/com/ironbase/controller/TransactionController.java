package com.ironbase.controller;

import com.ironbase.dto.TransactionDto;
import com.ironbase.model.Transaction;
import com.ironbase.service.TransactionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @GetMapping
    public List<Transaction> getAll() {
        return transactionService.getAll();
    }

    @GetMapping("/{id}")
    public Transaction getById(@PathVariable Long id) {
        return transactionService.getById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Transaction create(@Valid @RequestBody TransactionDto.CreateRequest request) {
        return transactionService.createTransaction(request);
    }

    @PostMapping("/{id}/checkout")
    public Transaction checkout(@PathVariable Long id, @Valid @RequestBody TransactionDto.CheckoutRequest request) {
        return transactionService.checkout(id, request);
    }

    @GetMapping(value = "/{id}/struk", produces = MediaType.TEXT_PLAIN_VALUE)
    public String getStruk(@PathVariable Long id) {
        return transactionService.getStruk(id);
    }
}
