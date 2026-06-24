import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CareerProvider } from "./context/CareerContext";

// Public Pages
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Dashboard Layout (Auth Guard)
import DashboardLayout from "./pages/DashboardLayout";

// Protected Pages
import Dashboard from "./pages/Dashboard";
import ResumeAnalysis from "./pages/ResumeAnalysis";
import CareerRecommendation from "./pages/CareerRecommendation";
import SkillGap from "./pages/SkillGap";
import LearningPath from "./pages/LearningPath";
import CourseDetails from "./pages/CourseDetails";
import QuizPage from "./pages/QuizPage";
import MockInterview from "./pages/MockInterview";
import InterviewReport from "./pages/InterviewReport";
import ProgressDashboard from "./pages/ProgressDashboard";
import Profile from "./pages/Profile";

function App() {
  return (
    <CareerProvider>
      <BrowserRouter>
        <Routes>
          {/* ─── Public Routes ─── */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ─── Protected Routes (inside DashboardLayout) ─── */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Resume Pipeline */}
            <Route path="/resume-analysis" element={<ResumeAnalysis />} />

            {/* Career & Skills */}
            <Route path="/career-recommendation" element={<CareerRecommendation />} />
            <Route path="/skill-gap" element={<SkillGap />} />

            {/* Learning */}
            <Route path="/learning-path" element={<LearningPath />} />
            <Route path="/course/:id" element={<CourseDetails />} />

            {/* Quizzes */}
            <Route path="/quiz/:id" element={<QuizPage />} />

            {/* Mock Interviews */}
            <Route path="/mock-interview" element={<MockInterview />} />
            <Route path="/interview-report" element={<InterviewReport />} />

            {/* Progress & Analytics */}
            <Route path="/progress" element={<ProgressDashboard />} />

            {/* Profile Settings */}
            <Route path="/profile" element={<Profile />} />

            {/* Admin Panel removed for single-user mode */}
          </Route>

          {/* ─── Catch-All Redirect ─── */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </CareerProvider>
  );
}

export default App;
