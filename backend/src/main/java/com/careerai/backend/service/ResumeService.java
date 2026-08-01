package com.careerai.backend.service;

import java.io.File;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.careerai.backend.entity.Resume;
import com.careerai.backend.repository.ResumeRepository;
import com.careerai.backend.util.JobRoleSkills;
import com.careerai.backend.util.PdfUtil;
import com.careerai.backend.util.SkillExtractor;

@Service
public class ResumeService {

    private final ResumeRepository repository;

    public ResumeService(ResumeRepository repository) {
        this.repository = repository;
    }

    public List<Resume> getResumeHistory(String email){

    return repository.findByEmailOrderByIdDesc(email);

    }

    public Resume uploadResume(
        MultipartFile file,
        String email,
        String targetRole
        ) throws IOException {

    String uploadDir = "D:/Project/CareerAI/uploads/";

    File directory = new File(uploadDir);

    if (!directory.exists()) {
        directory.mkdirs();
    }

    String fileName = file.getOriginalFilename();

    String filePath = uploadDir + fileName;

    file.transferTo(new File(filePath));

    String extractedText = PdfUtil.extractText(filePath);

    System.out.println(extractedText);

    List<String> skills = SkillExtractor.extractSkills(extractedText);

    List<String> requiredSkills = JobRoleSkills.ROLE_SKILLS.get(targetRole);

    List<String> missingSkills = new ArrayList<>();

    for (String skill : requiredSkills) {

        if (!skills.contains(skill)) {
            missingSkills.add(skill);
        }

    }

    int matchedSkills = requiredSkills.size() - missingSkills.size();

    int atsScore = (matchedSkills * 100) / requiredSkills.size();
    
    System.out.println(skills);
    System.out.println(requiredSkills);
    System.out.println(missingSkills);

    Resume resume = new Resume();

    resume.setEmail(email);
    resume.setFileName(fileName);
    resume.setFilePath(filePath);
    resume.setExtractedText(extractedText);
    resume.setExtractedSkills(skills);
    resume.setMissingSkills(missingSkills);
    resume.setAtsScore(atsScore);
    resume.setTargetRole(targetRole);
    resume.setUploadDate(LocalDateTime.now());

    

    return repository.save(resume);
}

}