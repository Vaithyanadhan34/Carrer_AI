package com.careerai.backend.dto;

import java.util.List;

public class SkillGapResponse {

    private String targetRole;
    private List<String> existingSkills;
    private List<String> missingSkills;

    public SkillGapResponse() {
    }

    public SkillGapResponse(String targetRole,
                            List<String> existingSkills,
                            List<String> missingSkills) {
        this.targetRole = targetRole;
        this.existingSkills = existingSkills;
        this.missingSkills = missingSkills;
    }

    public String getTargetRole() {
        return targetRole;
    }

    public void setTargetRole(String targetRole) {
        this.targetRole = targetRole;
    }

    public List<String> getExistingSkills() {
        return existingSkills;
    }

    public void setExistingSkills(List<String> existingSkills) {
        this.existingSkills = existingSkills;
    }

    public List<String> getMissingSkills() {
        return missingSkills;
    }

    public void setMissingSkills(List<String> missingSkills) {
        this.missingSkills = missingSkills;
    }
}