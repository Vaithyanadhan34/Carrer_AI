package com.careerai.backend.controller;

import com.careerai.backend.dto.InterviewQuestionDTO;
import com.careerai.backend.dto.InterviewReportResponse;
import com.careerai.backend.dto.InterviewSubmitRequest;
import com.careerai.backend.service.InterviewService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interview")
@CrossOrigin(origins = "http://localhost:5173")
public class InterviewController {

    private final InterviewService service;

    public InterviewController(InterviewService service) {
        this.service = service;
    }

    @GetMapping("/questions")
    public List<InterviewQuestionDTO> getQuestions(
            @RequestParam String role) {

        return service.getQuestions(role);
    }

    @PostMapping("/submit")
    public ResponseEntity<InterviewReportResponse> submitInterview(
            @RequestBody InterviewSubmitRequest request) {

        InterviewReportResponse report =
                service.evaluateInterview(request);

        return ResponseEntity.ok(report);
    }
}