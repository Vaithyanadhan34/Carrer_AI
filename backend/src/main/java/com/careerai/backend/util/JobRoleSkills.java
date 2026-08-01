package com.careerai.backend.util;

import java.util.*;

public class JobRoleSkills {

    public static final Map<String, List<String>> ROLE_SKILLS = new HashMap<>();

    static {

        ROLE_SKILLS.put(
                "Software Engineer",
                Arrays.asList(
                        "Java",
                        "Spring Boot",
                        "SQL",
                        "Git",
                        "GitHub",
                        "HTML",
                        "CSS",
                        "JavaScript",
                        "React",
                        "Data Structures",
                        "OOP",
                        "DBMS"
                )
        );

        ROLE_SKILLS.put(
                "Machine Learning Engineer",
                Arrays.asList(
                        "Python",
                        "Machine Learning",
                        "Deep Learning",
                        "TensorFlow",
                        "PyTorch",
                        "Pandas",
                        "NumPy",
                        "Scikit-learn",
                        "SQL",
                        "Statistics",
                        "Data Analysis"
                )
        );

        ROLE_SKILLS.put(
                "Data Analyst",
                Arrays.asList(
                        "SQL",
                        "Python",
                        "Excel",
                        "Power BI",
                        "Tableau",
                        "Statistics",
                        "Pandas",
                        "Data Visualization",
                        "Data Cleaning"
                )
        );

        ROLE_SKILLS.put(
                "Cloud Engineer",
                Arrays.asList(
                        "AWS",
                        "Azure",
                        "Docker",
                        "Kubernetes",
                        "Linux",
                        "Terraform",
                        "CI/CD",
                        "Git",
                        "Networking"
                )
        );

        ROLE_SKILLS.put(
                "UI/UX Designer",
                Arrays.asList(
                        "Figma",
                        "Adobe XD",
                        "UI Design",
                        "UX Research",
                        "Wireframing",
                        "Prototyping",
                        "User Testing",
                        "Design Systems",
                        "Accessibility"
                )
        );
    }

    public static List<String> getSkillsForRole(String role) {
        return ROLE_SKILLS.getOrDefault(role, new ArrayList<>());
    }
}