import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Problems from "./pages/Problems";
import PostProblem from "./pages/PostProblem";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardCTO from "./pages/DashboardCTO";
import DashboardFaculty from "./pages/DashboardFaculty";
import DashboardInstitution from "./pages/DashboardInstitution";
import DashboardAdmin from "./pages/DashboardAdmin";
import InstitutionDashboard from "./pages/InstitutionDashboard";
import { useAuth, AuthProvider } from "./context/AuthContext";
import FacultyProfile from "./pages/FacultyProfile";
import InstitutionProfile from "./pages/InstitutionProfile";


function DashboardRouter() {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" />;
  switch (user.role) {
    case "CTO":
      return <DashboardCTO />;
    case "Faculty":
      return <DashboardFaculty />;
    case "Institution":
      return <DashboardInstitution />;
    case "Admin":
      return <DashboardAdmin />;
    default:
      return <Navigate to="/" />;
  }
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow p-6 bg-gray-50">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/problems" element={<Problems />} />
              <Route path="/post-problem" element={<PostProblem />} />
              <Route path="/dashboard" element={<DashboardRouter />} />
              <Route path="/institution-dashboard" element={<InstitutionDashboard />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/faculty-profile" element={<FacultyProfile />} />
              <Route path="/institution-profile" element={<InstitutionProfile />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
