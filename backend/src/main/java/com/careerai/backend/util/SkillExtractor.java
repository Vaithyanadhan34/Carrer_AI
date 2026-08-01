package com.careerai.backend.util;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class SkillExtractor {

    private static final List<String> SKILLS = Arrays.asList(

            "Java",
    "Spring Boot",
    "Spring",
    "React",
    "Angular",
    "Vue",

    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",

    "MySQL",
    "SQL",
    "DBMS",
    "MongoDB",
    "PostgreSQL",

    "Git",
    "GitHub",

    "Docker",
    "Kubernetes",

    "AWS",
    "Azure",
    "GCP",

    "REST API",
    "Microservices",

    "Hibernate",
    "JUnit",

    "Python",
    "C",
    "C++",

    "Machine Learning",
    "Deep Learning",
    "Artificial Intelligence",
    "Data Science",

    "Data Structures",
    "Object-Oriented Programming",
    "OOP",

    "Problem Solving",
    "Software Development"
    );

    public static List<String> extractSkills(String resumeText) {

        List<String> foundSkills = new ArrayList<>();

        if (resumeText == null) {
            return foundSkills;
        }

        String text = resumeText.toLowerCase();

        for (String skill : SKILLS) {

            if (text.contains(skill.toLowerCase())) {

                foundSkills.add(skill);

            }

        }

        return foundSkills;

    }

}