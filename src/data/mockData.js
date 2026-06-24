// Mock Data for CareerAI Platform

export const jobRoles = [
  {
    id: "swe",
    name: "Software Engineer",
    expectedSalary: "$95,000 - $140,000",
    requiredSkills: ["React", "Node.js", "SQL", "Git", "Data Structures", "Algorithms", "REST APIs"],
    description: "Build, scale, and maintain modern web applications and service architectures.",
    matchPercentage: 92
  },
  {
    id: "mle",
    name: "Machine Learning Engineer",
    expectedSalary: "$110,000 - $165,000",
    requiredSkills: ["Python", "PyTorch", "scikit-learn", "Docker", "SQL", "Pandas", "Linear Algebra"],
    description: "Design and implement machine learning models, training pipelines, and production services.",
    matchPercentage: 78
  },
  {
    id: "da",
    name: "Data Analyst",
    expectedSalary: "$70,000 - $105,000",
    requiredSkills: ["SQL", "Tableau", "Excel", "Python", "Data Visualization", "Statistics"],
    description: "Extract insights from raw datasets and present actionable indicators to business stakeholders.",
    matchPercentage: 85
  },
  {
    id: "ce",
    name: "Cloud Engineer",
    expectedSalary: "$100,000 - $150,000",
    requiredSkills: ["AWS", "Terraform", "Docker", "Kubernetes", "Linux", "CI/CD Pipelines", "Networking"],
    description: "Architect, secure, and maintain resilient cloud infrastructure and deployment automation.",
    matchPercentage: 64
  },
  {
    id: "uiux",
    name: "UI/UX Designer",
    expectedSalary: "$80,000 - $120,000",
    requiredSkills: ["Figma", "Wireframing", "Prototyping", "User Research", "Visual Design", "Design Systems"],
    description: "Create engaging, user-centered layouts and visual identities for web and mobile products.",
    matchPercentage: 70
  }
];

export const courses = [
  {
    id: "react-mastery",
    name: "React.js Complete Masterclass",
    duration: "4 weeks",
    difficulty: "Intermediate",
    rating: 4.8,
    enrollCount: 1420,
    skillsLearned: ["React", "JavaScript", "REST APIs", "State Management"],
    description: "Master React.js from fundamentals to advanced state patterns, hooks, routing, and performance optimization.",
    modules: [
      {
        name: "Module 1: React Basics & Setup",
        lessons: [
          "Introduction to React and JSX",
          "Understanding components and props",
          "State management with useState",
          "Handling events and list rendering"
        ],
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
      },
      {
        name: "Module 2: Advanced React Hooks",
        lessons: [
          "Side effects with useEffect",
          "Creating references with useRef",
          "Optimizing rendering with useMemo and useCallback",
          "Building custom hooks"
        ],
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
      },
      {
        name: "Module 3: Routing & Global State",
        lessons: [
          "Single page routing with React Router",
          "Global state with useContext",
          "Managing complex state using useReducer",
          "Introduction to Redux Toolkit"
        ],
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
      },
      {
        name: "Module 4: Performance & Deployment",
        lessons: [
          "Code splitting and lazy loading",
          "Handling error boundaries",
          "Testing components with Vitest",
          "Deploying React apps to Vercel/Netlify"
        ],
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
      }
    ]
  },
  {
    id: "ml-foundations",
    name: "Machine Learning Foundations",
    duration: "6 weeks",
    difficulty: "Advanced",
    rating: 4.9,
    enrollCount: 890,
    skillsLearned: ["Python", "scikit-learn", "Linear Algebra", "Pandas"],
    description: "Learn the mathematical principles and programming frameworks to deploy supervised and unsupervised models.",
    modules: [
      {
        name: "Module 1: Mathematics for ML",
        lessons: [
          "Linear algebra and matrix structures",
          "Calculus and gradient descent",
          "Probability distributions and Bayes theory"
        ],
        videoUrl: "https://www.w3schools.com/html/movie.mp4"
      },
      {
        name: "Module 2: Supervised Learning",
        lessons: [
          "Linear and logistic regression",
          "Decision trees and random forests",
          "Support vector machines (SVM)"
        ],
        videoUrl: "https://www.w3schools.com/html/movie.mp4"
      },
      {
        name: "Module 3: Unsupervised Learning & Clustering",
        lessons: [
          "K-Means and hierarchical clustering",
          "Principal component analysis (PCA) for dimensionality reduction",
          "Anomaly detection models"
        ],
        videoUrl: "https://www.w3schools.com/html/movie.mp4"
      }
    ]
  },
  {
    id: "sql-analytics",
    name: "SQL & Relational Databases for Analytics",
    duration: "3 weeks",
    difficulty: "Beginner",
    rating: 4.7,
    enrollCount: 2310,
    skillsLearned: ["SQL", "SQL Databases", "Data Analysis"],
    description: "Write production-ready SQL queries, complex joins, window functions, and optimize queries for database analysis.",
    modules: [
      {
        name: "Module 1: SQL Foundations",
        lessons: [
          "Introduction to databases and schemas",
          "SELECT, WHERE, and sorting queries",
          "Basic aggregation with GROUP BY"
        ],
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
      },
      {
        name: "Module 2: Advanced Joins & Subqueries",
        lessons: [
          "INNER, LEFT, RIGHT, and FULL outer joins",
          "Nested subqueries and CTEs",
          "Set operations (UNION, INTERSECT)"
        ],
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
      },
      {
        name: "Module 3: Analytic Window Functions",
        lessons: [
          "ROW_NUMBER, RANK, and DENSE_RANK",
          "LAG and LEAD offsets",
          "Running totals and moving averages"
        ],
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
      }
    ]
  },
  {
    id: "cloud-devops",
    name: "Cloud Architecting with AWS",
    duration: "5 weeks",
    difficulty: "Advanced",
    rating: 4.6,
    enrollCount: 750,
    skillsLearned: ["AWS", "Docker", "Kubernetes", "CI/CD Pipelines"],
    description: "Design resilient, secure, and auto-scaling environments using Amazon Web Services (AWS) and modern containers.",
    modules: [
      {
        name: "Module 1: Core Cloud Infrastructure",
        lessons: [
          "Introduction to cloud computing and AWS regions",
          "Virtual Private Cloud (VPC) subnets",
          "Compute hosting with EC2 and Auto-Scaling"
        ],
        videoUrl: "https://www.w3schools.com/html/movie.mp4"
      },
      {
        name: "Module 2: Docker Containers",
        lessons: [
          "Understanding containerization vs virtual machines",
          "Writing custom Dockerfiles",
          "Managing local containers with Docker Compose"
        ],
        videoUrl: "https://www.w3schools.com/html/movie.mp4"
      },
      {
        name: "Module 3: Kubernetes Orchestration",
        lessons: [
          "Kubernetes architecture (Nodes, Pods, Control Plane)",
          "Deployments, Services, and Ingress routing",
          "AWS EKS setup and scaling"
        ],
        videoUrl: "https://www.w3schools.com/html/movie.mp4"
      }
    ]
  }
];

export const quizzes = [
  {
    id: "react-quiz",
    title: "React Core Concepts",
    description: "Test your understanding of React hooks, lifecycle, reconciliation, state updates, and virtual DOM.",
    timeLimit: 5,
    questions: [
      {
        question: "Which hook should be used to run a side effect only once after the component mounts?",
        options: [
          "useEffect(() => {}, [state])",
          "useEffect(() => {}, [])",
          "useEffect(() => {})",
          "useLayoutEffect(() => {}, [state])"
        ],
        correctAnswer: 1
      },
      {
        question: "What is the purpose of the 'key' prop in React lists?",
        options: [
          "To uniquely encrypt list items",
          "To trigger local state updates on item change",
          "To help React identify which items have changed, been added, or removed",
          "To bind styling rules to specific list components"
        ],
        correctAnswer: 2
      },
      {
        question: "Which of the following is true about React state updates?",
        options: [
          "They are synchronous and reflect immediately",
          "They may be batched for performance reasons",
          "State updates bypass component re-rendering",
          "You must directly mutate the state variable before calling the setter"
        ],
        correctAnswer: 1
      },
      {
        question: "What does useMemo do?",
        options: [
          "Caches the component JSX elements directly",
          "Memoizes a callback function's reference",
          "Memoizes the computed value of an expensive calculation",
          "Persists values across refreshes in LocalStorage"
        ],
        correctAnswer: 2
      },
      {
        question: "In React, what is the role of virtual DOM reconciliation?",
        options: [
          "It recompiles JSX into browser readable HTML tags",
          "It updates the entire page styling stylesheet",
          "It diffs the virtual DOM tree against the real DOM and applies only necessary updates",
          "It resolves HTTP REST conflicts dynamically"
        ],
        correctAnswer: 2
      }
    ]
  },
  {
    id: "ml-quiz",
    title: "Machine Learning Basics",
    description: "Evaluate your understanding of regression, overfitting, validation strategies, and basic algorithms.",
    timeLimit: 8,
    questions: [
      {
        question: "What does overfitting mean in machine learning?",
        options: [
          "The model performs poorly on training data but well on validation data",
          "The model generalizes perfectly to all unseen test sets",
          "The model performs well on training data but fails to generalize to validation/test sets",
          "The model parameters are too small to converge"
        ],
        correctAnswer: 2
      },
      {
        question: "Which technique is commonly used to prevent overfitting in models?",
        options: [
          "Increasing learning rate indefinitely",
          "Adding L1/L2 Regularization",
          "Removing validation split sets",
          "Setting all weights to zero"
        ],
        correctAnswer: 1
      },
      {
        question: "What is the primary objective of logistic regression?",
        options: [
          "To predict a continuous numerical value",
          "To find clusters of unlabeled coordinates",
          "To model binary probabilities and perform classification",
          "To compress dimensions into vector values"
        ],
        correctAnswer: 2
      },
      {
        question: "What does cross-validation help evaluate?",
        options: [
          "The speed of network databases",
          "The generalization capability and stability of a model",
          "The size of files on local disk",
          "The exact number of neurons needed for neural nets"
        ],
        correctAnswer: 1
      }
    ]
  },
  {
    id: "sql-quiz",
    title: "SQL Joins & Aggregations",
    description: "Verify your query design capabilities, aggregation understanding, and join behaviors.",
    timeLimit: 6,
    questions: [
      {
        question: "Which SQL join returns all rows from the left table, and matching rows from the right table?",
        options: [
          "INNER JOIN",
          "RIGHT JOIN",
          "LEFT JOIN",
          "FULL OUTER JOIN"
        ],
        correctAnswer: 2
      },
      {
        question: "What is the difference between WHERE and HAVING in SQL?",
        options: [
          "WHERE filters rows before aggregation; HAVING filters aggregated groups",
          "HAVING filters rows before aggregation; WHERE filters aggregated groups",
          "There is no difference, they are completely interchangeable",
          "WHERE is only used with joins; HAVING is only used with subqueries"
        ],
        correctAnswer: 0
      },
      {
        question: "Which function would you use to get the order of rows within a partition without gaps?",
        options: [
          "RANK()",
          "ROW_NUMBER()",
          "DENSE_RANK()",
          "LAG()"
        ],
        correctAnswer: 2
      }
    ]
  }
];

export const interviewQuestions = {
  Technical: {
    "Software Engineer": [
      "Can you explain the difference between client-side rendering (CSR) and server-side rendering (SSR) in web development?",
      "How does JavaScript handle asynchronous code execution? Explain event loop and microtask queue.",
      "What is the difference between SQL and NoSQL databases, and when would you choose one over the other?",
      "Can you describe how a hash map works internally and its average and worst-case time complexity?",
      "Explain the concept of REST APIs and how they compare to GraphQL."
    ],
    "Machine Learning Engineer": [
      "Explain the difference between L1 (Lasso) and L2 (Ridge) regularization and how they affect model weights.",
      "What is the vanishing gradient problem in deep neural networks, and what are some strategies to address it?",
      "Can you explain the difference between random forest and gradient boosting algorithms?",
      "How do you evaluate a classification model's performance when dealing with highly imbalanced datasets?",
      "What is bias-variance trade-off, and how do you diagnose high bias vs. high variance?"
    ],
    "Data Analyst": [
      "What is a CTE (Common Table Expression) in SQL, and when would you choose to use one over a subquery?",
      "Explain the difference between left joins, inner joins, and full outer joins, and how nulls behave.",
      "What are some key practices to design an effective data visualization dashboard for non-technical executives?",
      "Describe how you would approach cleaning a dataset that contains 20% missing values in critical columns.",
      "Can you explain the difference between standard deviation and variance?"
    ],
    "Cloud Engineer": [
      "What is infrastructure as code (IaC), and what benefits does it bring to infrastructure deployment?",
      "Explain the differences between containerization (Docker) and virtualization (VMware/VirtualBox).",
      "Describe how a typical CI/CD pipeline works, from code commit to production deployment.",
      "What are the core pillars of AWS Well-Architected Framework?",
      "How do you ensure high availability and disaster recovery in cloud infrastructure design?"
    ],
    "UI/UX Designer": [
      "What is a design system, and why is it valuable for frontend engineers and designers alike?",
      "Can you describe your process for conducting user research and synthesizing user personas?",
      "Explain the difference between wireframing, prototyping, and high-fidelity mockups.",
      "What are the key accessibility guidelines (WCAG) designers should keep in mind?",
      "How do you handle negative feedback from clients or engineering teams on your designs?"
    ]
  },
  HR: [
    "Tell me about yourself and your background in technology.",
    "Why are you interested in joining our company, and what value do you hope to bring?",
    "Describe a time you faced a difficult conflict within a team project and how you resolved it.",
    "What are your biggest strengths, and what is one technical or professional area you are working to improve?",
    "Where do you see yourself professionally in five years, and how does this role fit into that vision?"
  ],
  Behavioral: [
    "Tell me about a time you had to adapt to a major change in project requirements at the last minute.",
    "Give an example of a mistake you made in a technical project, how you communicated it, and what you learned.",
    "Describe a situation where you had to work with a teammate who was not contributing their fair share. What did you do?",
    "Tell me about a time you had to learn a completely new technology or tool in a short timeframe to solve a problem.",
    "Describe a time you went above and beyond your standard duties to ensure a project succeeded."
  ]
};

// Historical datasets for progress tracking chart indicators
export const initialHistory = {
  atsGrowth: [
    { date: "May 1", score: 62 },
    { date: "May 15", score: 65 },
    { date: "Jun 1", score: 74 },
    { date: "Jun 10", score: 79 },
    { date: "Jun 20", score: 88 }
  ],
  quizPerformance: [
    { date: "May 5", score: 60, quizName: "React Basics" },
    { date: "May 18", score: 75, quizName: "SQL Joins" },
    { date: "Jun 3", score: 90, quizName: "JavaScript Essentials" },
    { date: "Jun 15", score: 100, quizName: "React Core" }
  ],
  interviewPerformance: [
    { date: "May 10", score: 58 },
    { date: "May 25", score: 68 },
    { date: "Jun 8", score: 78 },
    { date: "Jun 18", score: 85 }
  ],
  skillGrowth: [
    { skill: "Frontend Development", score: 85 },
    { skill: "Database Queries", score: 75 },
    { skill: "System Design", score: 50 },
    { skill: "Algorithms & DS", score: 65 },
    { skill: "Cloud Services", score: 45 }
  ],
  learningProgress: [
    { date: "Week 1", hours: 4 },
    { date: "Week 2", hours: 8 },
    { date: "Week 3", hours: 12 },
    { date: "Week 4", hours: 18 }
  ]
};

// Testimonials for landing page
export const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Software Engineer @ Google",
    text: "The skill gap analyzer helped me identify that I was missing SQL window functions. Fixed my resume, did the course, and got hired!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120"
  },
  {
    name: "Arjun Patel",
    role: "Data Scientist @ Microsoft",
    text: "CareerAI's mock interviews were incredibly realistic. The feedback on my communication was eye-opening and helped me ace my actual interviews.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120"
  },
  {
    name: "Emma Chen",
    role: "Cloud Architect @ AWS",
    text: "From 72% ATS score to 91% in just 2 weeks. The resume improvement suggestions were spot-on. Highly recommend!",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120"
  }
];

export const allUsers = [
  { id: 1, name: "Alex Carter", email: "alex.carter@university.edu", role: "Student", joinDate: "May 15, 2026", status: "Active", atsScore: 78 },
  { id: 2, name: "Priya Singh", email: "priya.singh@college.edu", role: "Student", joinDate: "May 20, 2026", status: "Active", atsScore: 85 },
  { id: 3, name: "James Wilson", email: "james.w@grad.edu", role: "Graduate", joinDate: "May 10, 2026", status: "Active", atsScore: 92 },
  { id: 4, name: "Sofia Rodriguez", email: "sofia.r@student.edu", role: "Student", joinDate: "Jun 1, 2026", status: "Active", atsScore: 71 },
  { id: 5, name: "Ahmed Hassan", email: "ahmed.hassan@uni.edu", role: "Student", joinDate: "Jun 5, 2026", status: "Inactive", atsScore: 65 }
];

// Skills database
export const skillDatabase = [
  { name: "React", category: "Frontend", proficiency: "Expert", learningTime: "4 weeks" },
  { name: "JavaScript", category: "Programming", proficiency: "Expert", learningTime: "8 weeks" },
  { name: "Node.js", category: "Backend", proficiency: "Advanced", learningTime: "6 weeks" },
  { name: "SQL", category: "Database", proficiency: "Advanced", learningTime: "4 weeks" },
  { name: "Python", category: "Programming", proficiency: "Advanced", learningTime: "6 weeks" },
  { name: "Docker", category: "DevOps", proficiency: "Intermediate", learningTime: "3 weeks" },
  { name: "AWS", category: "Cloud", proficiency: "Intermediate", learningTime: "5 weeks" },
  { name: "System Design", category: "Architecture", proficiency: "Intermediate", learningTime: "8 weeks" }
];
