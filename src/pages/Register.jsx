import React, { useState, useEffect } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [role, setRole] = useState("Faculty");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [institutions, setInstitutions] = useState([]);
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

  // Form data
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    facultyId: "",
    ctoId: "",
    institutionId: "",
    institutionName: "",
    institutionType: "",
    department: "",
    designation: "",
    bio: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Limit phone number to 10 digits
    if (name === "phone") {
      const numericValue = value.replace(/\D/g, "").slice(0, 10);
      setFormData({
        ...formData,
        [name]: numericValue,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleVerifyAndRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      // Validation
      if (role === "Institution") {
        if (!formData.password) {
          setError("Please fill all required fields");
          setLoading(false);
          return;
        }
      } else {
        if (!formData.fullName || !formData.email || !formData.password) {
          setError("Please fill all required fields");
          setLoading(false);
          return;
        }
      }

      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match");
        setLoading(false);
        return;
      }

      // Step 1: Verify based on role
      let verificationResponse;

      if (role === "Faculty") {
        if (!formData.facultyId || !formData.institutionId) {
          setError("Faculty ID and Institution are required");
          setLoading(false);
          return;
        }

        verificationResponse = await fetch(
          "http://localhost:3001/api/verify/faculty",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              facultyId: formData.facultyId,
              fullName: formData.fullName,
            }),
          }
        );
      } else if (role === "CTO") {
        if (!formData.ctoId) {
          setError("CTO ID is required");
          setLoading(false);
          return;
        }

        verificationResponse = await fetch(
          "http://localhost:3001/api/verify/cto",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ctoId: formData.ctoId,
              fullName: formData.fullName,
            }),
          }
        );
      } else if (role === "Institution") {
        if (!formData.institutionId || !formData.institutionName) {
          setError("Institution ID and Name are required");
          setLoading(false);
          return;
        }

        verificationResponse = await fetch(
          "http://localhost:3001/api/verify/institution",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              institutionId: formData.institutionId,
              institutionName: formData.institutionName,
            }),
          }
        );
      } else if (role === "Admin") {
        setError("Admin accounts cannot be created through registration");
        setLoading(false);
        return;
      }

      const verificationData = await verificationResponse.json();

      if (!verificationData.success) {
        setError(
          verificationData.message ||
            "Verification failed. Please check your ID and Full Name"
        );
        setLoading(false);
        return;
      }

      // Step 2: If verification successful, register the user
      const registrationResponse = await fetch(
        "http://localhost:3001/api/auth/register-verified",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: role !== "Institution" ? formData.fullName : null,
            email: role !== "Institution" ? formData.email : null,
            phone: role !== "Institution" ? formData.phone : null,
            role: role,
            password: formData.password,
            facultyId: role === "Faculty" ? formData.facultyId : null,
            ctoId: role === "CTO" ? formData.ctoId : null,
            institutionId:
              role === "Institution"
                ? formData.institutionId
                : formData.institutionId || null,
            institutionName:
              role === "Institution" ? formData.institutionName : null,
            department: formData.department,
            designation: formData.designation,
            bio: formData.bio,
          }),
        }
      );

      const registrationData = await registrationResponse.json();

      if (registrationData.success) {
        // Store user in localStorage
        localStorage.setItem("user", JSON.stringify(registrationData.user));

        setSuccess("Registration successful! Redirecting to login...");
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        setError(registrationData.message || "Registration failed");
      }
    } catch (err) {
      setError(
        "Network error. Please make sure the backend server is running on port 3001"
      );
      console.error("Registration error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto shadow-lg mt-8">
      <CardHeader>
        <CardTitle>User Registration</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleVerifyAndRegister} className="space-y-4">
          {/* Error/Success Messages */}
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
              {success}
            </div>
          )}

          {/* Basic fields */}
          {role !== "Institution" && (
            <div className="grid grid-cols-2 gap-4">
              <Input
                name="fullName"
                placeholder="Full Name *"
                value={formData.fullName}
                onChange={handleInputChange}
                required
              />
              <Input
                name="email"
                placeholder="Email Address *"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            {role !== "Institution" && (
              <Input
                name="phone"
                placeholder="Phone Number (10 digits)"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                maxLength={10}
              />
            )}
            <select
              className={`p-2 border rounded ${role === "Institution" ? "col-span-2" : ""}`}
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="Faculty">Faculty</option>
              <option value="CTO">CTO</option>
              <option value="Institution">Institution</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              name="password"
              placeholder="Password *"
              type="password"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
            <Input
              name="confirmPassword"
              placeholder="Confirm Password *"
              type="password"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Role-specific fields */}
          {role === "Faculty" && (
            <>
              <select
                name="institutionId"
                className="p-2 border rounded w-full"
                value={formData.institutionId}
                onChange={handleInputChange}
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
                name="facultyId"
                placeholder="Faculty ID * (e.g., 10101)"
                value={formData.facultyId}
                onChange={handleInputChange}
                required
              />
            </>
          )}

          {role === "CTO" && (
            <>
              <Input
                name="ctoId"
                placeholder="CTO ID * (e.g., CTO001)"
                value={formData.ctoId}
                onChange={handleInputChange}
                required
              />
              <Input
                name="designation"
                placeholder="Designation"
                value={formData.designation}
                onChange={handleInputChange}
              />
              <Textarea
                name="bio"
                placeholder="Company focus area"
                rows={3}
                value={formData.bio}
                onChange={handleInputChange}
              />
            </>
          )}

          {role === "Institution" && (
            <>
              <Input
                name="institutionId"
                placeholder="Institution ID * (e.g., 101)"
                value={formData.institutionId}
                onChange={handleInputChange}
                required
              />
              <Input
                name="institutionName"
                placeholder="Institution Name * (e.g., IIT Delhi)"
                value={formData.institutionName}
                onChange={handleInputChange}
                required
              />
              <Input
                name="institutionType"
                placeholder="Institution Type (e.g., IIT, IIM, IISc)"
                value={formData.institutionType}
                onChange={handleInputChange}
              />
            </>
          )}

          {role === "Admin" && (
            <p className="text-gray-500 text-sm">
              Admin accounts are created internally. Please contact system
              administrator.
            </p>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={loading || role === "Admin"}
          >
            {loading ? "Processing..." : "Verify & Register"}
          </Button>
        </form>
      </CardContent>
      <CardFooter>
        <p className="text-xs text-gray-500">
          * Required fields. Your ID will be verified before registration is
          completed.
        </p>
      </CardFooter>
    </Card>
  );
}
