package com.ironbase.service;

import com.ironbase.dto.GymMemberDto;
import com.ironbase.exception.InvalidOperationException;
import com.ironbase.exception.ResourceNotFoundException;
import com.ironbase.model.GymMember;
import com.ironbase.repository.GymMemberRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GymMemberService {

    private final GymMemberRepository gymMemberRepository;

    public GymMemberService(GymMemberRepository gymMemberRepository) {
        this.gymMemberRepository = gymMemberRepository;
    }

    public List<GymMember> getAll() {
        return gymMemberRepository.findAll();
    }

    public GymMember getById(Long id) {
        return gymMemberRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Member dengan id " + id + " tidak ditemukan"));
    }

    public GymMember create(GymMemberDto.Create dto) {
        if (gymMemberRepository.existsByEmail(dto.getEmail())) {
            throw new InvalidOperationException("Email sudah terdaftar: " + dto.getEmail());
        }
        GymMember member = new GymMember(
                dto.getNama(), dto.getNoTelp(), dto.getEmail(), dto.getPassword(), dto.getJenisMembership()
        );
        return gymMemberRepository.save(member);
    }

    public GymMember perpanjangMembership(Long id, int bulan) {
        if (bulan <= 0) {
            throw new InvalidOperationException("Durasi perpanjangan harus lebih dari 0 bulan");
        }
        GymMember member = getById(id);
        member.perpanjangMembership(bulan);
        return gymMemberRepository.save(member);
    }

    public void delete(Long id) {
        if (!gymMemberRepository.existsById(id)) {
            throw new ResourceNotFoundException("Member dengan id " + id + " tidak ditemukan");
        }
        gymMemberRepository.deleteById(id);
    }
}
