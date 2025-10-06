import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";

function Navbar() {
  const { user, logout } = useAuth();
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Get user from localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setCurrentUser(null);
    logout();
    navigate('/login');
  };

  const displayUser = user || currentUser;

  return (
    <nav className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl">Edhitch Connect</Link>
      <div className="flex items-center space-x-4">
        {!displayUser && <Link to="/">Home</Link>}
        {displayUser && <Link to="/problems">Problems</Link>}
        {displayUser?.role === "CTO" && <Link to="/post-problem">Post a Problem</Link>}
        {displayUser?.role === "CTO" && <Link to="/cto-solutions">View Solutions</Link>}
        {displayUser?.role === "Institution" && <Link to="/institution-dashboard">Dashboard</Link>}
        {displayUser?.role === "Institution" && <Link to="/institution-solutions">Review Solutions</Link>}
        {displayUser?.role && displayUser?.role !== "Institution" && displayUser?.role !== "CTO" && <Link to="/dashboard">Dashboard</Link>}
        {displayUser?.role === "Faculty" && <Link to="/faculty-profile">My Profile</Link>}

        {!displayUser ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-blue-800 px-3 py-1 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">
                {displayUser.role === "Institution"
                  ? displayUser.institution_name
                  : displayUser.name || displayUser.institution_name}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
