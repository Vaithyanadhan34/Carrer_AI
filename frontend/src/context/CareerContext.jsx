import React, { createContext, useContext, useState, useEffect } from "react";
import { jobRoles, initialHistory, courses } from "../data/mockData";

const CareerContext = createContext();

export const useCareer = () => useContext(CareerContext);

export const CareerProvider = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved || "light"; // Default to light theme
  });

  // User state
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null; // No default user — require explicit login/register
  });

  // Resume uploads history
  const [resumes, setResumes] = useState(() => {
    const saved = localStorage.getItem("resumes");
    return saved ? JSON.parse(saved) : [
      {
        id: "res-1",
        fileName: "Alex_Carter_Resume_v1.pdf",
        uploadDate: "June 10, 2026",
        atsScore: 78,
        targetRole: "Software Engineer",
        extractedSkills: ["React", "JavaScript", "HTML", "CSS", "SQL", "Git"],
        projectsExtracted: ["Personal Portfolio", "E-commerce Landing Page"],
        educationExtracted: ["Global Tech University - B.S. Computer Science"],
        certificationsExtracted: ["AWS Cloud Practitioner"],
        missingSkills: ["Node.js", "REST APIs", "Data Structures", "TypeScript"],
        improvementSuggestions: [
          "Include quantitative metrics in project descriptions (e.g. 'improved performance by 20%').",
          "Incorporate missing software keywords like 'REST APIs' and 'Node.js' to increase ATS scoring.",
          "Add cloud deployment or CI/CD topics to project details."
        ],
        jobRecommendations: ["Junior Software Developer", "React Frontend Engineer", "Associate Support Engineer"]
      }
    ];
  });

  // Enrolled courses state
  const [enrolledCourses, setEnrolledCourses] = useState(() => {
    const saved = localStorage.getItem("enrolledCourses");
    return saved ? JSON.parse(saved) : {
      "react-mastery": {
        progress: 25,
        completedLessons: ["Introduction to React and JSX"],
        // module-level gating: unlockedModules[0] true, others locked
        unlockedModules: [true, false, false, false],
        passedModules: [false, false, false, false],
        finalProjectSubmitted: false,
        projectSubmission: null
      }
    };
  });

  // Quiz attempts state
  const [quizAttempts, setQuizAttempts] = useState(() => {
    const saved = localStorage.getItem("quizAttempts");
    return saved ? JSON.parse(saved) : [
      {
        id: "qa-1",
        quizId: "react-quiz",
        quizTitle: "React Core Concepts",
        score: 80,
        totalQuestions: 5,
        correctAnswers: 4,
        wrongAnswers: 1,
        date: "June 12, 2026"
      }
    ];
  });

  // Mock interview history
  const [interviews, setInterviews] = useState(() => {
    const saved = localStorage.getItem("interviews");
    return saved ? JSON.parse(saved) : [
      {
        id: "int-1",
        type: "Technical",
        role: "Software Engineer",
        date: "June 15, 2026",
        overallScore: 76,
        scores: {
          technical: 78,
          communication: 80,
          confidence: 72,
          grammar: 75
        },
        strengths: ["Strong understanding of component-based architectures", "Clear explanation of React state updates", "Excellent syntax and grammar"],
        weaknesses: ["Struggled slightly explaining JavaScript event loop microtasks", "Confidence dipped when answering database scaling questions"],
        suggestions: [
          "Practice dry-running algorithms on whiteboards to build logical confidence.",
          "Review execution loops and microtask vs macrotask execution orders.",
          "Do mock tests on system scaling and relational database normalization rules."
        ],
        transcript: [
          { sender: "ai", text: "Can you explain the difference between client-side rendering (CSR) and server-side rendering (SSR)?" },
          { sender: "user", text: "Client side rendering loads a blank page and JS renders it in the browser. Server side rendering generates the full HTML on the server and returns it, which is faster and better for SEO." }
        ]
      }
    ];
  });

  // Career recommendations state
  const [recommendedCareers, setRecommendedCareers] = useState([]);

  // Analytics history data
  const [progressHistory, setProgressHistory] = useState(() => {
    const saved = localStorage.getItem("progressHistory");
    return saved ? JSON.parse(saved) : initialHistory;
  });

  // Sync state values to localStorage
  useEffect(() => {
    localStorage.setItem("theme", theme);
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      document.body.classList.add("dark");
    } else {
      root.classList.remove("dark");
      document.body.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  useEffect(() => {
    localStorage.setItem("resumes", JSON.stringify(resumes));
  }, [resumes]);

  useEffect(() => {
    localStorage.setItem("enrolledCourses", JSON.stringify(enrolledCourses));
  }, [enrolledCourses]);

  useEffect(() => {
    localStorage.setItem("quizAttempts", JSON.stringify(quizAttempts));
  }, [quizAttempts]);

  useEffect(() => {
    localStorage.setItem("interviews", JSON.stringify(interviews));
  }, [interviews]);

  useEffect(() => {
    localStorage.setItem("progressHistory", JSON.stringify(progressHistory));
  }, [progressHistory]);

  // Compute placement readiness score
  const [placementReadinessScore, setPlacementReadinessScore] = useState(72);

  useEffect(() => {
    // Basic calculation for visual feedback
    const base = 50;
    const atsContribution = resumes.length > 0 ? (resumes[0].atsScore * 0.3) : 15;
    const courseContribution = Math.min(Object.keys(enrolledCourses).length * 5, 20);
    const quizContribution = quizAttempts.length > 0 ? (quizAttempts.reduce((acc, q) => acc + q.score, 0) / quizAttempts.length * 0.2) : 10;
    const interviewContribution = interviews.length > 0 ? (interviews[0].overallScore * 0.2) : 10;
    
    setPlacementReadinessScore(Math.round(base + atsContribution + courseContribution + quizContribution + interviewContribution - 40));
  }, [resumes, enrolledCourses, quizAttempts, interviews]);

  // Actions
  const toggleTheme = () => {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  };

  const login = (email, password) => {
    // Simulate Login
    const mockUser = {
      name: "Alex Carter",
      email: email,
      phone: "+1 (555) 019-2834",
      college: "Global Tech University",
      department: "Computer Science & Engineering",
      currentYear: "3rd Year",
      skills: ["React", "JavaScript", "HTML", "CSS", "SQL", "Git"],
      interests: ["Web Development", "Artificial Intelligence"],
      cgpa: "3.8",
      projects: "Personal Portfolio, E-commerce Landing Page",
      certifications: "AWS Cloud Practitioner",
      avatar: "",
      isAdmin: false
    };
    setUser(mockUser);
    return true;
  };

  const register = (userData) => {
    // Simulate Register
    const newUser = {
      ...userData,
      skills: ["React", "JavaScript"],
      interests: [],
      avatar: "",
      isAdmin: false
    };
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (profileData) => {
    setUser(prev => ({ ...prev, ...profileData }));
  };

  // Upload Resume simulator
  const uploadResume = (fileName, targetRole) => {
    const score = Math.floor(Math.random() * 25) + 65; // random score between 65 and 90
    
    // Simulate extraction base on target role
    let extractedSkills = ["React", "JavaScript", "HTML", "CSS"];
    let missingKeywords = ["Node.js", "SQL", "REST APIs"];
    let suggestions = [
      "Include metrics that highlight your achievements in bullet points.",
      "Add links to your public code repositories (GitHub, GitLab)."
    ];

    if (targetRole === "Machine Learning Engineer") {
      extractedSkills = ["Python", "Pandas", "Linear Algebra"];
      missingKeywords = ["PyTorch", "Docker", "scikit-learn"];
      suggestions.push("Specify which deep learning models you configured and how you optimized them.");
    } else if (targetRole === "Cloud Engineer") {
      extractedSkills = ["Linux", "Networking"];
      missingKeywords = ["AWS", "Terraform", "Docker", "Kubernetes"];
      suggestions.push("Outline cloud security practices or configuration management you deployed.");
    }

    const newResume = {
      id: "res-" + Date.now(),
      fileName,
      uploadDate: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      atsScore: score,
      targetRole,
      extractedSkills,
      projectsExtracted: ["Portfolio Website", "Classroom Lab Assignment"],
      educationExtracted: [`${user.college} - B.S. ${user.department}`],
      certificationsExtracted: user.certifications ? [user.certifications] : ["General Development Certificate"],
      missingSkills,
      improvementSuggestions: suggestions,
      jobRecommendations: [`Associate ${targetRole}`, `Junior ${targetRole}`, "Technical Support Analyst"]
    };

    setResumes(prev => [newResume, ...prev]);

    // Update historical progress
    setProgressHistory(prev => {
      const today = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" });
      return {
        ...prev,
        atsGrowth: [...prev.atsGrowth, { date: today, score }]
      };
    });

    return newResume;
  };

  // Generate Career recommendations
  const generateCareerRecommendations = (inputs) => {
    const { skills, interests, cgpa } = inputs;
    
    // Dynamically calculate match percentages based on skill matching
    const results = jobRoles.map(role => {
      const matched = role.requiredSkills.filter(skill => 
        skills.some(s => s.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(s.toLowerCase()))
      );
      
      const skillScore = role.requiredSkills.length > 0 ? (matched.length / role.requiredSkills.length) * 100 : 50;
      
      // Calculate overall matching using skills, CGPA, and interests
      let interestScore = 0;
      if (interests) {
        const matchesInterest = interests.some(interest => 
          role.name.toLowerCase().includes(interest.toLowerCase()) || 
          role.description.toLowerCase().includes(interest.toLowerCase())
        );
        interestScore = matchesInterest ? 20 : 0;
      }
      
      const cgpaScore = parseFloat(cgpa) >= 3.5 ? 10 : parseFloat(cgpa) >= 3.0 ? 5 : 0;
      
      const finalMatch = Math.min(Math.round(skillScore * 0.7 + interestScore + cgpaScore), 100);

      return {
        ...role,
        matchPercentage: Math.max(finalMatch, 40) // set a floor of 40%
      };
    }).sort((a, b) => b.matchPercentage - a.matchPercentage);

    setRecommendedCareers(results);
    return results;
  };

  // Course Enrollment Actions
  const enrollInCourse = (courseId) => {
    setEnrolledCourses(prev => {
      if (prev[courseId]) return prev;
      // find course to determine module count
      const course = courses.find(c => c.id === courseId);
      const moduleCount = course ? course.modules.length : 1;
      return {
        ...prev,
        [courseId]: {
          progress: 0,
          completedLessons: [],
          unlockedModules: Array.from({ length: moduleCount }, (_, i) => i === 0),
          passedModules: Array.from({ length: moduleCount }, () => false),
          finalProjectSubmitted: false,
          projectSubmission: null
        }
      };
    });
  };

  const updateLessonProgress = (courseId, lessonName, isCompleted) => {
    setEnrolledCourses(prev => {
      const current = prev[courseId] || { progress: 0, completedLessons: [] };
      let updatedLessons = [...current.completedLessons];
      
      if (isCompleted) {
        if (!updatedLessons.includes(lessonName)) {
          updatedLessons.push(lessonName);
        }
      } else {
        updatedLessons = updatedLessons.filter(l => l !== lessonName);
      }

      // Calculate new progress percentage
      const course = courses.find(c => c.id === courseId);
      const totalLessons = course ? course.modules.reduce((sum, mod) => sum + mod.lessons.length, 0) : 1;
      const progress = Math.round((updatedLessons.length / totalLessons) * 100);

      const updated = {
        ...prev,
        [courseId]: {
          progress,
          completedLessons: updatedLessons,
          unlockedModules: current.unlockedModules || [],
          passedModules: current.passedModules || [],
          finalProjectSubmitted: current.finalProjectSubmitted || false,
          projectSubmission: current.projectSubmission || null
        }
      };

      // Add to progress hours logic
      if (isCompleted) {
        setProgressHistory(history => {
          const lastIndex = history.learningProgress.length - 1;
          const updatedLearning = [...history.learningProgress];
          if (lastIndex >= 0) {
            updatedLearning[lastIndex] = {
              ...updatedLearning[lastIndex],
              hours: updatedLearning[lastIndex].hours + 1.5
            };
          }
          return {
            ...history,
            learningProgress: updatedLearning
          };
        });
      }

      return updated;
    });
  };

  // Mark a module quiz passed and unlock next module
  const markModulePassed = (courseId, moduleIdx) => {
    setEnrolledCourses(prev => {
      const current = prev[courseId] || { progress: 0, completedLessons: [] };
      const unlocked = Array.isArray(current.unlockedModules) ? [...current.unlockedModules] : [];
      const passed = Array.isArray(current.passedModules) ? [...current.passedModules] : [];

      passed[moduleIdx] = true;
      // unlock next module if exists
      if (typeof unlocked[moduleIdx + 1] !== 'undefined') {
        unlocked[moduleIdx + 1] = true;
      }

      // recalc progress: count passed modules over total modules
      const course = courses.find(c => c.id === courseId);
      const moduleCount = course ? course.modules.length : passed.length;
      const passedCount = passed.filter(Boolean).length;
      const progress = Math.round((passedCount / moduleCount) * 100);

      return {
        ...prev,
        [courseId]: {
          ...current,
          unlockedModules: unlocked,
          passedModules: passed,
          progress
        }
      };
    });
  };

  // Submit final project for a course (upload simulated)
  const submitProject = (courseId, fileName) => {
    setEnrolledCourses(prev => {
      const current = prev[courseId] || { progress: 0, completedLessons: [] };
      const updated = {
        ...prev,
        [courseId]: {
          ...current,
          finalProjectSubmitted: true,
          projectSubmission: { fileName, date: new Date().toLocaleDateString() },
          progress: 100
        }
      };

      // update progress history
      setProgressHistory(history => {
        const today = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" });
        return {
          ...history,
          learningProgress: [...history.learningProgress, { date: today, hours: 4 }]
        };
      });

      return updated;
    });
  };

  // Submit Quiz Action
  const submitQuizResult = (quizId, quizTitle, scorePercent, correctAnswers, wrongAnswers) => {
    const totalQ = correctAnswers + wrongAnswers;
    const newAttempt = {
      id: "qa-" + Date.now(),
      quizId,
      quizTitle,
      score: scorePercent,
      totalQuestions: totalQ,
      correctAnswers,
      wrongAnswers,
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
    };

    setQuizAttempts(prev => [newAttempt, ...prev]);

    // Update history tracker
    setProgressHistory(prev => {
      const today = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" });
      return {
        ...prev,
        quizPerformance: [...prev.quizPerformance, { date: today, score: scorePercent, quizName: quizTitle }]
      };
    });

    return newAttempt;
  };

  // Save Mock Interview Report
  const saveMockInterviewReport = (type, role, transcript, overallScore, scores, strengths, weaknesses, suggestions) => {
    const newReport = {
      id: "int-" + Date.now(),
      type,
      role,
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      overallScore,
      scores,
      strengths,
      weaknesses,
      suggestions,
      transcript
    };

    setInterviews(prev => [newReport, ...prev]);

    // Update history tracker
    setProgressHistory(prev => {
      const today = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" });
      return {
        ...prev,
        interviewPerformance: [...prev.interviewPerformance, { date: today, score: overallScore }]
      };
    });

    return newReport;
  };

  const refreshResumes = async () => {
    const email = user?.email || "vidya@gmail.com";
    try {
      const response = await fetch(`http://localhost:8080/api/resume/history?email=${encodeURIComponent(email)}`);
      if (response.ok) {
        const data = await response.json();
        setResumes(data);
      }
    } catch (err) {
      console.error("Failed to fetch resume history from backend", err);
    }
  };

  useEffect(() => {
    refreshResumes();
  }, [user]);

  return (
    <CareerContext.Provider value={{
      theme,
      toggleTheme,
      user,
      login,
      register,
      logout,
      updateProfile,
      resumes,
      uploadResume,
      refreshResumes,
      recommendedCareers,
      generateCareerRecommendations,
      enrolledCourses,
      enrollInCourse,
      updateLessonProgress,
      quizAttempts,
      submitQuizResult,
      interviews,
      saveMockInterviewReport,
      progressHistory,
      placementReadinessScore
    }}>
      {children}
    </CareerContext.Provider>
  );
};
