import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function Login() {
  const { login } = useAuth();
  const [role, setRole] = useState("CTO");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(role, name);
    navigate("/dashboard");
  };

  return (
    <Card className="max-w-md mx-auto shadow-lg">
      <CardHeader><CardTitle>Login</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border p-2 rounded"
          >
            <option>CTO</option>
            <option>Faculty</option>
            <option>Institution</option>
            <option>Admin</option>
          </select>
          <Button type="submit">Login</Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default Login;
