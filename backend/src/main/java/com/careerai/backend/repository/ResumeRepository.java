package com.careerai.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.careerai.backend.entity.Resume;

public interface ResumeRepository extends JpaRepository<Resume, Long> {

    List<Resume> findByEmailOrderByIdDesc(String email);

    Optional<Resume> findTopByEmailOrderByIdDesc(String email);

}