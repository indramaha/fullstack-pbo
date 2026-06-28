package com.ironbase.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class StaffDto {
    @NotBlank private String nama;
    @NotBlank private String noTelp;
    @Email @NotBlank private String email;
    @NotBlank private String password;
    @NotBlank private String posisi;     // ADMIN / KASIR
    @NotBlank private String shiftKerja;
    @PositiveOrZero private double gaji;
}
