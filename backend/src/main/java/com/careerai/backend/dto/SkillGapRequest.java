package com.careerai.backend.dto;

public class SkillGapRequest {

    private String email;
    private String targetRole;

    public SkillGapRequest() {
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getTargetRole() {
        return targetRole;
    }

    public void setTargetRole(String targetRole) {
        this.targetRole = targetRole;
    }
}