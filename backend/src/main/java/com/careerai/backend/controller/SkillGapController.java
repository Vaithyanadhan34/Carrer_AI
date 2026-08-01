package com.careerai.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import org.springframework.http.ResponseEntity;

import com.careerai.backend.dto.SkillGapRequest;
import com.careerai.backend.dto.SkillGapResponse;
import com.careerai.backend.service.SkillGapService;
import com.careerai.backend.repository.ResumeRepository;
import com.careerai.backend.entity.Resume;
import com.careerai.backend.util.JobRoleSkills;

import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class SkillGapController {


    @Autowired
    private ResumeRepository resumeRepository;


    @GetMapping("/skill-gap")
    public ResponseEntity<?> compareSkills(
            @RequestParam String email,
            @RequestParam String targetRole
    ){

        Resume resume = resumeRepository
        .findTopByEmailOrderByIdDesc(email)
        .orElseThrow(() -> new RuntimeException("Resume not found"));


        List<String> userSkills = resume.getExtractedSkills();


        List<String> required =
            JobRoleSkills.ROLE_SKILLS.get(targetRole);


        List<String> existing = new ArrayList<>();
        List<String> missing = new ArrayList<>();


        for(String skill : required){

            if(userSkills.stream()
                .anyMatch(
                  s -> s.trim()
                  .equalsIgnoreCase(skill)
                )
            ){
                existing.add(skill);
            }
            else{
                missing.add(skill);
            }
        }


        Map<String,Object> response = new HashMap<>();

        response.put("existingSkills",existing);
        response.put("missingSkills",missing);
        response.put("targetRole",targetRole);


        return ResponseEntity.ok(response);
    }
}