package com.ironbase.service;

import com.ironbase.dto.MembershipPlanDto;
import com.ironbase.exception.InvalidOperationException;
import com.ironbase.exception.ResourceNotFoundException;
import com.ironbase.model.MembershipPlan;
import com.ironbase.repository.MembershipPlanRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MembershipPlanService {

    private final MembershipPlanRepository membershipPlanRepository;

    public MembershipPlanService(MembershipPlanRepository membershipPlanRepository) {
        this.membershipPlanRepository = membershipPlanRepository;
    }

    public List<MembershipPlan> getAll() {
        return membershipPlanRepository.findAll();
    }

    public MembershipPlan getById(Long id) {
        return membershipPlanRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Membership plan dengan id " + id + " tidak ditemukan"));
    }

    public MembershipPlan create(MembershipPlanDto dto) {
        if (membershipPlanRepository.findByIdPlan(dto.getIdPlan()).isPresent()) {
            throw new InvalidOperationException("ID plan sudah digunakan: " + dto.getIdPlan());
        }
        MembershipPlan plan = new MembershipPlan(
                dto.getIdPlan(), dto.getNamaPlan(), dto.getDurasiBulan(), dto.getHargaPaket()
        );
        return membershipPlanRepository.save(plan);
    }

    public MembershipPlan setDiskon(Long id, double persen) {
        MembershipPlan plan = getById(id);
        plan.setDiskon(persen);
        return membershipPlanRepository.save(plan);
    }
}
