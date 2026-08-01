package com.careerai.backend.dto;

import java.util.List;

public class InterviewSubmitRequest {

    private String role;
    private List<AnswerDto> answers;

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public List<AnswerDto> getAnswers() {
        return answers;
    }

    public void setAnswers(List<AnswerDto> answers) {
        this.answers = answers;
    }
}