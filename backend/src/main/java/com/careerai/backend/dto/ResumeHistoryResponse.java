package com.careerai.backend.dto;

import java.time.LocalDateTime;

public class ResumeHistoryResponse {

    private Long id;

    private String fileName;

    private int atsScore;

    private String targetRole;

    private LocalDateTime uploadDate;

    public ResumeHistoryResponse(){}

    public ResumeHistoryResponse(Long id,
                                 String fileName,
                                 int atsScore,
                                 String targetRole,
                                 LocalDateTime uploadDate){

        this.id=id;
        this.fileName=fileName;
        this.atsScore=atsScore;
        this.targetRole=targetRole;
        this.uploadDate=uploadDate;
    }

    public Long getId() {
        return id;
    }

    public String getFileName() {
        return fileName;
    }

    public int getAtsScore() {
        return atsScore;
    }

    public String getTargetRole() {
        return targetRole;
    }

    public LocalDateTime getUploadDate() {
        return uploadDate;
    }

}