package com.ironbase.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class MembershipPlanDto {
    @NotBlank private String idPlan;
    @NotBlank private String namaPlan;
    @Positive private int durasiBulan;
    @Positive private double hargaPaket;
}
