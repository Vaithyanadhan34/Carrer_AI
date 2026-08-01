package com.careerai.backend.config;

import com.careerai.backend.entity.InterviewQuestion;
import com.careerai.backend.repository.InterviewQuestionRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private final InterviewQuestionRepository repository;

    public DatabaseSeeder(InterviewQuestionRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (repository.count() == 0) {
            List<InterviewQuestion> questions = new ArrayList<>();

            // ==========================================
            // SOFTWARE ENGINEER QUESTIONS
            // ==========================================
            questions.add(createQuestion(
                    "Software Engineer",
                    "What is the time complexity of searching in a balanced Binary Search Tree (BST)?",
                    "O(1)",
                    "O(log n)",
                    "O(n)",
                    "O(n log n)",
                    "O(log n)",
                    "Algorithms",
                    "Easy"
            ));

            questions.add(createQuestion(
                    "Software Engineer",
                    "Which of the following is NOT a fundamental principle of Object-Oriented Programming (OOP)?",
                    "Encapsulation",
                    "Inheritance",
                    "Compilation",
                    "Polymorphism",
                    "Compilation",
                    "OOP Concepts",
                    "Easy"
            ));

            questions.add(createQuestion(
                    "Software Engineer",
                    "What does HTTP status code 403 represent?",
                    "Unauthorized",
                    "Forbidden",
                    "Not Found",
                    "Bad Request",
                    "Forbidden",
                    "Web Architecture",
                    "Medium"
            ));

            questions.add(createQuestion(
                    "Software Engineer",
                    "In Git, how do you download the history of a remote repository and integrate it locally?",
                    "git pull",
                    "git fetch",
                    "git clone",
                    "git push",
                    "git pull",
                    "Version Control",
                    "Easy"
            ));

            questions.add(createQuestion(
                    "Software Engineer",
                    "Which data structure is typically used to implement a Breadth-First Search (BFS) on a graph?",
                    "Stack",
                    "Queue",
                    "Heap",
                    "Hash Table",
                    "Queue",
                    "Data Structures",
                    "Medium"
            ));

            // ==========================================
            // MACHINE LEARNING ENGINEER QUESTIONS
            // ==========================================
            questions.add(createQuestion(
                    "Machine Learning Engineer",
                    "What is the purpose of an activation function in a neural network?",
                    "To regularize weights",
                    "To introduce non-linearity",
                    "To calculate gradients",
                    "To normalize inputs",
                    "To introduce non-linearity",
                    "Neural Networks",
                    "Medium"
            ));

            questions.add(createQuestion(
                    "Machine Learning Engineer",
                    "Which of the following algorithms is a supervised learning algorithm?",
                    "K-Means",
                    "PCA",
                    "Random Forest",
                    "DBSCAN",
                    "Random Forest",
                    "Supervised Learning",
                    "Easy"
            ));

            questions.add(createQuestion(
                    "Machine Learning Engineer",
                    "What technique is commonly used to prevent overfitting in deep learning models?",
                    "Dropout",
                    "Gradient Descent",
                    "One-hot encoding",
                    "Grid Search",
                    "Dropout",
                    "Regularization",
                    "Medium"
            ));

            questions.add(createQuestion(
                    "Machine Learning Engineer",
                    "What metric is most appropriate for evaluating a classification model with highly imbalanced classes?",
                    "Mean Squared Error",
                    "Accuracy",
                    "F1-Score",
                    "R-squared",
                    "F1-Score",
                    "Model Evaluation",
                    "Medium"
            ));

            questions.add(createQuestion(
                    "Machine Learning Engineer",
                    "What is the primary role of the learning rate in Gradient Descent?",
                    "It controls the size of steps taken to reach the minimum",
                    "It determines the number of epochs",
                    "It initializes the weights",
                    "It regularizes the loss function",
                    "It controls the size of steps taken to reach the minimum",
                    "Optimization",
                    "Easy"
            ));

            // ==========================================
            // DATA ANALYST QUESTIONS
            // ==========================================
            questions.add(createQuestion(
                    "Data Analyst",
                    "In SQL, which clause is used to filter group results after using a GROUP BY clause?",
                    "WHERE",
                    "HAVING",
                    "FILTER",
                    "LIMIT",
                    "HAVING",
                    "SQL",
                    "Easy"
            ));

            questions.add(createQuestion(
                    "Data Analyst",
                    "Which of the following charts is best suited for showing the correlation between two continuous variables?",
                    "Bar Chart",
                    "Pie Chart",
                    "Scatter Plot",
                    "Histogram",
                    "Scatter Plot",
                    "Data Visualization",
                    "Easy"
            ));

            questions.add(createQuestion(
                    "Data Analyst",
                    "What is the term used to describe data that has missing or inconsistent values?",
                    "Structured Data",
                    "Clean Data",
                    "Dirty Data",
                    "Raw Data",
                    "Dirty Data",
                    "Data Cleaning",
                    "Easy"
            ));

            questions.add(createQuestion(
                    "Data Analyst",
                    "In Excel or Google Sheets, which function is used to look up a value in the first column of a table range and return a value in the same row from another column?",
                    "INDEX",
                    "MATCH",
                    "VLOOKUP",
                    "SUMIF",
                    "VLOOKUP",
                    "Spreadsheets",
                    "Easy"
            ));

            questions.add(createQuestion(
                    "Data Analyst",
                    "What does a correlation coefficient of -0.9 indicate?",
                    "No correlation",
                    "Weak positive correlation",
                    "Strong negative correlation",
                    "Weak negative correlation",
                    "Strong negative correlation",
                    "Statistics",
                    "Medium"
            ));

            // ==========================================
            // CLOUD ENGINEER QUESTIONS
            // ==========================================
            questions.add(createQuestion(
                    "Cloud Engineer",
                    "Which AWS service is designed for hosting virtual servers?",
                    "S3",
                    "RDS",
                    "EC2",
                    "Lambda",
                    "EC2",
                    "Cloud Providers",
                    "Easy"
            ));

            questions.add(createQuestion(
                    "Cloud Engineer",
                    "What is the primary benefit of infrastructure as code (IaC)?",
                    "Automated deployments",
                    "Visual diagramming",
                    "Version-controlled infrastructure definition",
                    "Manual resource optimization",
                    "Version-controlled infrastructure definition",
                    "IaC",
                    "Medium"
            ));

            questions.add(createQuestion(
                    "Cloud Engineer",
                    "In cloud computing, what does 'Serverless' mean?",
                    "Servers do not exist",
                    "Cloud providers manage server allocation dynamically",
                    "Applications run on user machines",
                    "No network connection is needed",
                    "Cloud providers manage server allocation dynamically",
                    "Serverless",
                    "Easy"
            ));

            questions.add(createQuestion(
                    "Cloud Engineer",
                    "Which tool is commonly used to package applications and their dependencies into lightweight containers?",
                    "Kubernetes",
                    "Docker",
                    "Terraform",
                    "Jenkins",
                    "Docker",
                    "Containers",
                    "Easy"
            ));

            questions.add(createQuestion(
                    "Cloud Engineer",
                    "What is the main purpose of a Content Delivery Network (CDN) like Amazon CloudFront?",
                    "Database caching",
                    "Distributing static content globally with low latency",
                    "Code compilation",
                    "Load balancing traffic",
                    "Distributing static content globally with low latency",
                    "Networking",
                    "Medium"
            ));

            // ==========================================
            // UI/UX DESIGNER QUESTIONS
            // ==========================================
            questions.add(createQuestion(
                    "UI/UX Designer",
                    "What does UI stand for in product design?",
                    "User Interaction",
                    "User Interface",
                    "User Information",
                    "Universal Interface",
                    "User Interface",
                    "General",
                    "Easy"
            ));

            questions.add(createQuestion(
                    "UI/UX Designer",
                    "What design principle refers to the visual weight of elements in a layout?",
                    "Balance",
                    "Contrast",
                    "Hierarchy",
                    "Alignment",
                    "Balance",
                    "Design Principles",
                    "Easy"
            ));

            questions.add(createQuestion(
                    "UI/UX Designer",
                    "What is a low-fidelity representation of a design used to map layout and user flow called?",
                    "Mockup",
                    "Prototype",
                    "Wireframe",
                    "High-fidelity design",
                    "Wireframe",
                    "Prototyping",
                    "Easy"
            ));

            questions.add(createQuestion(
                    "UI/UX Designer",
                    "Which color scheme uses variations in lightness and saturation of a single color?",
                    "Analogous",
                    "Monochromatic",
                    "Complementary",
                    "Triadic",
                    "Monochromatic",
                    "Color Theory",
                    "Easy"
            ));

            questions.add(createQuestion(
                    "UI/UX Designer",
                    "What is the main goal of user research?",
                    "To write CSS styles",
                    "To understand user behaviors, needs, and motivations",
                    "To create high-fidelity vector icons",
                    "To test page loading speeds",
                    "To understand user behaviors, needs, and motivations",
                    "Research",
                    "Medium"
            ));

            repository.saveAll(questions);
            System.out.println(">>> Database seeded successfully with 25 interview questions! <<<");
        }
    }

    private InterviewQuestion createQuestion(
            String role,
            String questionText,
            String optionA,
            String optionB,
            String optionC,
            String optionD,
            String correctAnswer,
            String topic,
            String difficulty
    ) {
        InterviewQuestion q = new InterviewQuestion();
        q.setRole(role);
        q.setQuestion(questionText);
        q.setOptionA(optionA);
        q.setOptionB(optionB);
        q.setOptionC(optionC);
        q.setOptionD(optionD);
        q.setCorrectAnswer(correctAnswer);
        q.setTopic(topic);
        q.setDifficulty(difficulty);
        return q;
    }
}
