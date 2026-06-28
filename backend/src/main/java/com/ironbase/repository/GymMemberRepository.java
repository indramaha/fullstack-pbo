package com.ironbase.repository;

import com.ironbase.model.GymMember;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface GymMemberRepository extends JpaRepository<GymMember, Long> {
    Optional<GymMember> findByEmail(String email);
    List<GymMember> findByStatusAktif(boolean statusAktif);
    boolean existsByEmail(String email);
}
