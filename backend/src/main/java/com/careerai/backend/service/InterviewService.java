package com.careerai.backend.service;

import com.careerai.backend.dto.*;
import com.careerai.backend.entity.InterviewQuestion;
import com.careerai.backend.repository.InterviewQuestionRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class InterviewService {

    @Autowired
    private InterviewQuestionRepository repository;

    // ===========================
    // Get Questions
    // ===========================
    public List<InterviewQuestionDTO> getQuestions(String role) {

        List<InterviewQuestion> questions =
                repository.findByRole(role);

        Collections.shuffle(questions);

        return questions.stream()
                .limit(10)
                .map(q -> {

                    InterviewQuestionDTO dto =
                            new InterviewQuestionDTO();

                    dto.setId(q.getId());
                    dto.setQuestion(q.getQuestion());
                    dto.setOptionA(q.getOptionA());
                    dto.setOptionB(q.getOptionB());
                    dto.setOptionC(q.getOptionC());
                    dto.setOptionD(q.getOptionD());

                    return dto;

                })
                .collect(Collectors.toList());
    }

    // ===========================
    // Evaluate Interview
    // ===========================
    public InterviewReportResponse evaluateInterview(
            InterviewSubmitRequest request) {

        int correct = 0;

        List<String> weakTopics = new ArrayList<>();

        for (AnswerDto answer : request.getAnswers()) {

            InterviewQuestion question =
                    repository.findById(answer.getQuestionId())
                            .orElse(null);

            if (question == null)
                continue;

            String selected = switch (answer.getSelectedAnswer()) {
    case "A" -> question.getOptionA();
    case "B" -> question.getOptionB();
    case "C" -> question.getOptionC();
    case "D" -> question.getOptionD();
    default -> "";
};

if (question.getCorrectAnswer().equalsIgnoreCase(selected)) {
    correct++;
}else {
                
                weakTopics.add(question.getTopic());

            }

        }

        InterviewReportResponse report =
                new InterviewReportResponse();

        report.setScore(correct);

        report.setCorrectAnswers(correct);

        report.setWrongAnswers(
                request.getAnswers().size() - correct);

        report.setTotalQuestions(
                request.getAnswers().size());

        int percentage =
                (correct * 100) / request.getAnswers().size();

        report.setPercentage(percentage);

        report.setWeakTopics(weakTopics);

        return report;
    }
}