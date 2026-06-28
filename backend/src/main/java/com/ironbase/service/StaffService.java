package com.ironbase.service;

import com.ironbase.dto.StaffDto;
import com.ironbase.exception.InvalidOperationException;
import com.ironbase.exception.ResourceNotFoundException;
import com.ironbase.model.Staff;
import com.ironbase.repository.StaffRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StaffService {

    private final StaffRepository staffRepository;

    public StaffService(StaffRepository staffRepository) {
        this.staffRepository = staffRepository;
    }

    public List<Staff> getAll() {
        return staffRepository.findAll();
    }

    public Staff getById(Long id) {
        return staffRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Staff dengan id " + id + " tidak ditemukan"));
    }

    public Staff create(StaffDto dto) {
        if (staffRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new InvalidOperationException("Email sudah terdaftar: " + dto.getEmail());
        }
        Staff staff = new Staff(
                dto.getNama(), dto.getNoTelp(), dto.getEmail(), dto.getPassword(),
                dto.getPosisi(), dto.getShiftKerja(), dto.getGaji()
        );
        return staffRepository.save(staff);
    }

    public void delete(Long id) {
        if (!staffRepository.existsById(id)) {
            throw new ResourceNotFoundException("Staff dengan id " + id + " tidak ditemukan");
        }
        staffRepository.deleteById(id);
    }
}
