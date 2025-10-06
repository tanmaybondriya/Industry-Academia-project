import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function Login() {
  const { login } = useAuth();
  const [role, setRole] = useState("User");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [institutionId, setInstitutionId] = useState("");
  const [institutionName, setInstitutionName] = useState("");
  const [institutions, setInstitutions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Fetch institutions list for dropdown
  useEffect(() => {
    const fetchInstitutions = async () => {
      try {
        const response = await fetch("http://localhost:3001/api/institutions/list");
        const data = await response.json();
        setInstitutions(data);
      } catch (err) {
        console.error("Error fetching institutions:", err);
      }
    };
    fetchInstitutions();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let response;

      // Institution login - different endpoint
      if (role === "Institution") {
        if (!institutionId || !institutionName || !password) {
          setError("Please enter Institution ID, Name and Password");
          setLoading(false);
          return;
        }

        response = await fetch('http://localhost:3001/api/auth/login-institution', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ institutionId, institutionName, password })
        });
      } else if (role === "Faculty") {
        // Faculty login with institution
        if (!institutionId || !email || !password) {
          setError("Please select institution and enter email and password");
          setLoading(false);
          return;
        }

        response = await fetch('http://localhost:3001/api/auth/login-faculty', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ institutionId, email, password })
        });
      } else {
        // Regular user login (CTO, Admin)
        if (!email || !password) {
          setError("Please enter both email and password");
          setLoading(false);
          return;
        }

        response = await fetch('http://localhost:3001/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
      }

      const data = await response.json();

      if (data.success) {
        // Store user in localStorage
        localStorage.setItem('user', JSON.stringify(data.user));

        // Update AuthContext
        login(data.user.role, data.user.institution_name || data.user.name);

        // Redirect based on role
        if (data.user.role === 'CTO') {
          navigate("/post-problem");
        } else if (data.user.role === 'Faculty') {
          navigate("/problems");
        } else if (data.user.role === 'Institution') {
          navigate("/institution-dashboard");
        } else {
          navigate("/dashboard");
        }
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      setError("Network error. Please check if backend is running.");
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-md mx-auto shadow-lg mt-10">
      <CardHeader>
        <CardTitle>Login to Edhitch Connect</CardTitle>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <select
            className="w-full p-2 border rounded"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="User">User (CTO/Admin)</option>
            <option value="Faculty">Faculty</option>
            <option value="Institution">Institution</option>
          </select>

          {role === "Institution" ? (
            <>
              <Input
                placeholder="Institution ID (e.g., 101)"
                value={institutionId}
                onChange={(e) => setInstitutionId(e.target.value)}
                required
              />
              <Input
                placeholder="Institution Name (e.g., IIT Delhi)"
                value={institutionName}
                onChange={(e) => setInstitutionName(e.target.value)}
                required
              />
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </>
          ) : role === "Faculty" ? (
            <>
              <select
                className="w-full p-2 border rounded"
                value={institutionId}
                onChange={(e) => setInstitutionId(e.target.value)}
                required
              >
                <option value="">Select Institution *</option>
                {institutions.map((inst) => (
                  <option key={inst.id} value={inst.id}>
                    {inst.name} ({inst.type})
                  </option>
                ))}
              </select>
              <Input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </>
          ) : (
            <>
              <Input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </Button>

          <p className="text-sm text-center text-gray-600 mt-4">
            Don't have an account?{" "}
            <a href="/register" className="text-blue-600 hover:underline">
              Register here
            </a>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}

export default Login;