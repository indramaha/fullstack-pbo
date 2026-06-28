package com.ironbase.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

public class GymMemberDto {

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor
    public static class Create {
        @NotBlank private String nama;
        @NotBlank private String noTelp;
        @Email @NotBlank private String email;
        @NotBlank private String password;
        @NotBlank private String jenisMembership;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor
    public static class PerpanjangRequest {
        private int bulan;
    }
}
