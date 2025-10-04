import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function InstitutionDashboard() {
  const [problems, setProblems] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState({});
  const [assigningProblem, setAssigningProblem] = useState(null);

  // Get logged-in institution data from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const institutionId = user.institution_id;

  useEffect(() => {
    if (institutionId) {
      fetchProblems();
      fetchFaculties();
    } else {
      setError("Institution ID not found. Please login again.");
      setLoading(false);
    }
  }, [institutionId]);

  const fetchProblems = async () => {
    try {
      const response = await fetch(
        `http://localhost:3001/api/problems/institution/${institutionId}`
      );
      const data = await response.json();
      setProblems(data);
    } catch (err) {
      setError("Failed to fetch problems");
      console.error("Error fetching problems:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchFaculties = async () => {
    try {
      const response = await fetch(
        `http://localhost:3001/api/faculty/institution/${institutionId}`
      );
      const data = await response.json();
      setFaculties(data);
    } catch (err) {
      console.error("Error fetching faculties:", err);
    }
  };

  const handleAssignProblem = async (problemId) => {
    const facultyId = selectedFaculty[problemId];

    if (!facultyId) {
      alert("Please select a faculty member");
      return;
    }

    setAssigningProblem(problemId);

    try {
      const response = await fetch(
        `http://localhost:3001/api/problems/${problemId}/assign`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ facultyId: parseInt(facultyId) }),
        }
      );

      if (response.ok) {
        const updatedProblem = await response.json();

        // Update the problems list with the assigned problem
        setProblems((prev) =>
          prev.map((p) => (p.id === problemId ? updatedProblem : p))
        );

        alert("Problem assigned successfully!");
        setSelectedFaculty((prev) => ({ ...prev, [problemId]: "" }));
      } else {
        alert("Failed to assign problem");
      }
    } catch (err) {
      console.error("Error assigning problem:", err);
      alert("Error assigning problem");
    } finally {
      setAssigningProblem(null);
    }
  };

  const handleFacultyChange = (problemId, facultyId) => {
    setSelectedFaculty((prev) => ({
      ...prev,
      [problemId]: facultyId,
    }));
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "open":
        return "bg-green-500";
      case "assigned":
        return "bg-blue-500";
      case "in progress":
        return "bg-yellow-500";
      case "completed":
        return "bg-gray-500";
      default:
        return "bg-gray-400";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-2xl">
            Institution Dashboard - {user.institution_name}
          </CardTitle>
          <p className="text-gray-600">
            View all problems reported to your institution and assign them to faculty members
          </p>
        </CardHeader>
      </Card>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {problems.length === 0 ? (
        <Card>
          <CardContent className="p-6">
            <p className="text-center text-gray-500">
              No problems reported to your institution yet.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {problems.map((problem) => (
            <Card key={problem.id} className="shadow-md">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-xl">{problem.title}</CardTitle>
                    <p className="text-sm text-gray-500 mt-1">
                      Posted by: {problem.posted_by_name} (CTO ID: {problem.posted_by_cto_id})
                    </p>
                  </div>
                  <Badge className={`${getStatusColor(problem.status)} text-white`}>
                    {problem.status || "Open"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">{problem.description}</p>

                {problem.required_skills && (
                  <div className="mb-4">
                    <p className="font-semibold text-sm mb-2">Required Skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {JSON.parse(problem.required_skills).map((skill, index) => (
                        <Badge key={index} variant="outline">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mb-4 text-sm text-gray-600">
                  <p>Posted on: {new Date(problem.created_at).toLocaleDateString()}</p>
                </div>

                {problem.assigned_to_faculty_id ? (
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-sm font-semibold text-blue-800">
                      Assigned to: {problem.assigned_faculty_name || `Faculty ID: ${problem.assigned_to_faculty_id}`}
                    </p>
                  </div>
                ) : (
                  <div className="border-t pt-4 mt-4">
                    <p className="font-semibold mb-2">Assign to Faculty:</p>
                    <div className="flex gap-2">
                      <select
                        className="flex-1 p-2 border rounded"
                        value={selectedFaculty[problem.id] || ""}
                        onChange={(e) =>
                          handleFacultyChange(problem.id, e.target.value)
                        }
                      >
                        <option value="">Select Faculty</option>
                        {faculties.map((faculty) => (
                          <option key={faculty.id} value={faculty.id}>
                            {faculty.full_name} - {faculty.department} ({faculty.designation})
                          </option>
                        ))}
                      </select>
                      <Button
                        onClick={() => handleAssignProblem(problem.id)}
                        disabled={
                          !selectedFaculty[problem.id] ||
                          assigningProblem === problem.id
                        }
                      >
                        {assigningProblem === problem.id
                          ? "Assigning..."
                          : "Assign"}
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
