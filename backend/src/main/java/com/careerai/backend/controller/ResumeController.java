package com.careerai.backend.controller;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.careerai.backend.entity.Resume;
import com.careerai.backend.service.ResumeService;

@RestController
@RequestMapping("/api/resume")
@CrossOrigin("*")
public class ResumeController {

    private final ResumeService service;

    public ResumeController(ResumeService service) {
        this.service = service;
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadResume(  
            @RequestParam("file") MultipartFile file,
            @RequestParam("email") String email ,
            @RequestParam("targetRole") String targetRole)
            
            {

        try {

            Resume resume = service.uploadResume(file, email, targetRole);

            return ResponseEntity.ok(resume);

        } catch (Exception e) {

            e.printStackTrace();

            return ResponseEntity.status(500)
                    .body(e.getMessage());
        }
    }
    @GetMapping("/history")
public ResponseEntity<List<Resume>> history(
        @RequestParam String email){

    return ResponseEntity.ok(
            service.getResumeHistory(email)
    );

}
}