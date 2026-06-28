package com.ironbase.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

public class TransactionDto {

    /** Request untuk membuat transaksi baru. */
    @Getter @Setter @NoArgsConstructor @AllArgsConstructor
    public static class CreateRequest {
        @NotNull private Long staffId;
        private Long memberId; // opsional (boleh null untuk transaksi non-member)
        @NotEmpty private List<ItemRequest> items;
    }

    /**
     * Satu baris item dalam keranjang. `itemType` menentukan ke entitas
     * mana `itemId` merujuk — inilah representasi DTO dari polymorphism
     * Purchasable: SUPPLEMENT, MERCHANDISE, atau MEMBERSHIP_PLAN.
     */
    @Getter @Setter @NoArgsConstructor @AllArgsConstructor
    public static class ItemRequest {
        @NotBlank private String itemType; // SUPPLEMENT | MERCHANDISE | MEMBERSHIP_PLAN
        @NotNull private Long itemId;
        @Positive private int quantity;
    }

    /** Request untuk menyelesaikan pembayaran transaksi. */
    @Getter @Setter @NoArgsConstructor @AllArgsConstructor
    public static class CheckoutRequest {
        @NotBlank private String metodePembayaran; // CASH | QRIS
    }
}
