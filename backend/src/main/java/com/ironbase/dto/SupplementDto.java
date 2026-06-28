package com.ironbase.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class SupplementDto {
    @NotBlank private String kodeBarang;
    @NotBlank private String namaBarang;
    @PositiveOrZero private int stok;
    @PositiveOrZero private double hargaDasar;
    private LocalDate tanggalKadaluarsa;
    @PositiveOrZero private int beratGram;
    @NotBlank private String jenis;
}
