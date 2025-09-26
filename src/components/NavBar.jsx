import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-blue-700 text-white px-6 py-4 flex justify-between">
      <Link to="/" className="font-bold text-xl">Edhitch Connect</Link>
      <div className="space-x-4">
        <Link to="/problems">Problems</Link>
        {user?.role === "CTO" && <Link to="/post-problem">Post a Problem</Link>}
        {user?.role && <Link to="/dashboard">Dashboard</Link>}
        {user?.role === "Faculty" && <Link to="/faculty-profile">My Profile</Link>}

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <button onClick={logout} className="ml-2">Logout</button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
