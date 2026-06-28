package com.ironbase.controller;

import com.ironbase.dto.MembershipPlanDto;
import com.ironbase.model.MembershipPlan;
import com.ironbase.service.MembershipPlanService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/membership-plans")
public class MembershipPlanController {

    private final MembershipPlanService membershipPlanService;

    public MembershipPlanController(MembershipPlanService membershipPlanService) {
        this.membershipPlanService = membershipPlanService;
    }

    @GetMapping
    public List<MembershipPlan> getAll() {
        return membershipPlanService.getAll();
    }

    @GetMapping("/{id}")
    public MembershipPlan getById(@PathVariable Long id) {
        return membershipPlanService.getById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MembershipPlan create(@Valid @RequestBody MembershipPlanDto dto) {
        return membershipPlanService.create(dto);
    }

    @PatchMapping("/{id}/diskon")
    public MembershipPlan setDiskon(@PathVariable Long id, @RequestBody Map<String, Double> body) {
        double persen = body.getOrDefault("persen", 0.0);
        return membershipPlanService.setDiskon(id, persen);
    }
}
