package com.ironbase.controller;

import com.ironbase.dto.GymMemberDto;
import com.ironbase.model.GymMember;
import com.ironbase.service.GymMemberService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/members")
public class GymMemberController {

    private final GymMemberService gymMemberService;

    public GymMemberController(GymMemberService gymMemberService) {
        this.gymMemberService = gymMemberService;
    }

    @GetMapping
    public List<GymMember> getAll() {
        return gymMemberService.getAll();
    }

    @GetMapping("/{id}")
    public GymMember getById(@PathVariable Long id) {
        return gymMemberService.getById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public GymMember create(@Valid @RequestBody GymMemberDto.Create dto) {
        return gymMemberService.create(dto);
    }

    @PatchMapping("/{id}/perpanjang")
    public GymMember perpanjang(@PathVariable Long id, @RequestBody GymMemberDto.PerpanjangRequest request) {
        return gymMemberService.perpanjangMembership(id, request.getBulan());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        gymMemberService.delete(id);
    }
}
