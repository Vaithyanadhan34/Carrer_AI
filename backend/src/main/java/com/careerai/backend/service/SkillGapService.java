package com.careerai.backend.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.careerai.backend.dto.SkillGapResponse;
import com.careerai.backend.entity.Resume;
import com.careerai.backend.repository.ResumeRepository;
import com.careerai.backend.util.JobRoleSkills;

@Service
public class SkillGapService {

    @Autowired
    private ResumeRepository resumeRepository;

    public SkillGapResponse compareSkills(String email, String targetRole) {

        Resume resume = resumeRepository
                .findTopByEmailOrderByIdDesc(email)
                .orElseThrow(() -> new RuntimeException("Resume not found"));

        List<String> userSkills = resume.getExtractedSkills();

        List<String> requiredSkills =
                JobRoleSkills.getSkillsForRole(targetRole);

        List<String> existing = new ArrayList<>();
        List<String> missing = new ArrayList<>();

        for (String skill : requiredSkills) {

            boolean found = false;

            for (String userSkill : userSkills) {

                if (userSkill.equalsIgnoreCase(skill)) {
                    found = true;
                    break;
                }
            }

            if (found) {
                existing.add(skill);
            } else {
                missing.add(skill);
            }
        }

        return new SkillGapResponse(
                targetRole,
                existing,
                missing
        );
    }
}