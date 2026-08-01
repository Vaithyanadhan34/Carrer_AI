package com.careerai.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name="interview_questions")
public class InterviewQuestion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String role;

    @Column(columnDefinition = "TEXT")
    private String question;

    @Column(name="option_a")
    private String optionA;

    @Column(name="option_b")
    private String optionB;

    @Column(name="option_c")
    private String optionC;

    @Column(name="option_d")
    private String optionD;

    @Column(name="correct_answer")
    private String correctAnswer;

    private String topic;

    private String difficulty;

    public InterviewQuestion(){}

    public Long getId() {
        return id;
    }

    public String getRole() {
        return role;
    }

    public String getQuestion() {
        return question;
    }

    public String getOptionA() {
        return optionA;
    }

    public String getOptionB() {
        return optionB;
    }

    public String getOptionC() {
        return optionC;
    }

    public String getOptionD() {
        return optionD;
    }

    public String getCorrectAnswer() {
        return correctAnswer;
    }

    public String getTopic() {
        return topic;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public void setId(Long id) {
        this.id=id;
    }

    public void setRole(String role) {
        this.role=role;
    }

    public void setQuestion(String question) {
        this.question=question;
    }

    public void setOptionA(String optionA) {
        this.optionA=optionA;
    }

    public void setOptionB(String optionB) {
        this.optionB=optionB;
    }

    public void setOptionC(String optionC) {
        this.optionC=optionC;
    }

    public void setOptionD(String optionD) {
        this.optionD=optionD;
    }

    public void setCorrectAnswer(String correctAnswer) {
        this.correctAnswer=correctAnswer;
    }

    public void setTopic(String topic) {
        this.topic=topic;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty=difficulty;
    }

}