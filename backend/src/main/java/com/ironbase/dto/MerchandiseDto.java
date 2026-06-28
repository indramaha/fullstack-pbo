package com.ironbase.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class MerchandiseDto {
    @NotBlank private String kodeBarang;
    @NotBlank private String namaBarang;
    @PositiveOrZero private int stok;
    @PositiveOrZero private double hargaDasar;
    @NotBlank private String ukuran;
    @NotBlank private String warna;
    @NotBlank private String kategori;
}
