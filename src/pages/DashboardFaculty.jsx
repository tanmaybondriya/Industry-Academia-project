import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

export default function DashboardFaculty() {
  const [problems, setProblems] = useState([]);
  const [filteredProblems, setFilteredProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [showSolutionForm, setShowSolutionForm] = useState(false);

  // Filters
  const [statusFilter, setStatusFilter] = useState("all");
  const [skillFilter, setSkillFilter] = useState("");
  const [sortBy, setSortBy] = useState("date");

  // Solution form state
  const [solutionText, setSolutionText] = useState("");
  const [attachments, setAttachments] = useState("");
  const [solutionStatus, setSolutionStatus] = useState("Draft");
  const [existingSolution, setExistingSolution] = useState(null);

  // Get logged-in faculty data from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const facultyTableId = user.faculty_table_id; // This is the faculty table's id
  const facultyUserId = user.id;

  useEffect(() => {
    if (facultyTableId) {
      fetchAssignedProblems();
    } else {
      setError("Faculty ID not found. Please login again.");
      setLoading(false);
    }
  }, [facultyTableId]);

  useEffect(() => {
    applyFilters();
  }, [problems, statusFilter, skillFilter, sortBy]);

  const fetchAssignedProblems = async () => {
    try {
      const response = await fetch(
        `http://localhost:3001/api/faculty/${facultyTableId}/assigned-problems`
      );
      const data = await response.json();
      setProblems(data);
      setFilteredProblems(data);
    } catch (err) {
      setError("Failed to fetch assigned problems");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...problems];

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter(p => p.status?.toLowerCase() === statusFilter.toLowerCase());
    }

    // Skill filter
    if (skillFilter) {
      filtered = filtered.filter(p => {
        const skills = JSON.parse(p.required_skills || "[]");
        return skills.some(skill =>
          skill.toLowerCase().includes(skillFilter.toLowerCase())
        );
      });
    }

    // Sort
    if (sortBy === "date") {
      filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    } else if (sortBy === "title") {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    setFilteredProblems(filtered);
  };

  const handleProvideSolution = async (problem) => {
    setSelectedProblem(problem);

    // Check if solution already exists
    try {
      const response = await fetch(
        `http://localhost:3001/api/solutions/problem/${problem.id}`
      );
      const solutions = await response.json();
      const mySolution = solutions.find(s => s.faculty_user_id === facultyUserId);

      if (mySolution) {
        setExistingSolution(mySolution);
        setSolutionText(mySolution.solution_text);
        setAttachments(mySolution.attachments || "");
        setSolutionStatus(mySolution.status);
        // Store solution info in problem for display
        problem.solution_status = mySolution.status;
        problem.solution_revision = mySolution.revision_number;
      } else {
        setExistingSolution(null);
        setSolutionText("");
        setAttachments("");
        setSolutionStatus("Draft");
      }
    } catch (err) {
      console.error("Error fetching solution:", err);
    }

    setShowSolutionForm(true);
  };

  const handleSubmitSolution = async (isDraft = false) => {
    if (!solutionText.trim()) {
      alert("Please enter a solution");
      return;
    }

    const status = isDraft ? "Draft" : "Submitted";
    const solutionData = {
      problemId: selectedProblem.id,
      facultyId: facultyTableId,
      facultyUserId: facultyUserId,
      solutionText,
      attachments,
      status
    };

    try {
      let response;
      if (existingSolution) {
        // Update existing solution
        response = await fetch(
          `http://localhost:3001/api/solutions/${existingSolution.id}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(solutionData)
          }
        );
      } else {
        // Create new solution
        response = await fetch("http://localhost:3001/api/solutions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(solutionData)
        });
      }

      const data = await response.json();
      if (data.success) {
        alert(isDraft ? "✅ Solution saved as draft" : "✅ Solution submitted successfully!");
        setShowSolutionForm(false);
        setSelectedProblem(null);
        setSolutionText("");
        setAttachments("");
        setExistingSolution(null);
        // Refresh problems to show updated status
        fetchAssignedProblems();
      } else {
        alert("Failed to save solution");
      }
    } catch (err) {
      console.error("Error saving solution:", err);
      alert("Error saving solution");
    }
  };

  const handleDeleteSolution = async () => {
    if (!existingSolution || existingSolution.status !== "Draft") {
      alert("Can only delete draft solutions");
      return;
    }

    if (!confirm("Are you sure you want to delete this draft?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:3001/api/solutions/${existingSolution.id}`,
        { method: "DELETE" }
      );
      const data = await response.json();
      if (data.success) {
        alert("Draft deleted successfully");
        setShowSolutionForm(false);
        setSelectedProblem(null);
        setSolutionText("");
        setAttachments("");
        setExistingSolution(null);
      }
    } catch (err) {
      console.error("Error deleting solution:", err);
      alert("Error deleting solution");
    }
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
            Faculty Dashboard - {user.name}
          </CardTitle>
          <p className="text-gray-600">
            {user.department} | {user.institution_name}
          </p>
        </CardHeader>
      </Card>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-semibold mb-1 block">Status Filter</label>
              <select
                className="w-full p-2 border rounded"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="open">Open</option>
                <option value="assigned">Assigned</option>
                <option value="in progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold mb-1 block">Skill Filter</label>
              <Input
                placeholder="Search by skill..."
                value={skillFilter}
                onChange={(e) => setSkillFilter(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-semibold mb-1 block">Sort By</label>
              <select
                className="w-full p-2 border rounded"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="date">Date (Newest First)</option>
                <option value="title">Title (A-Z)</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Problems List */}
      {filteredProblems.length === 0 ? (
        <Card>
          <CardContent className="p-6">
            <p className="text-center text-gray-500">
              No problems assigned to you yet.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredProblems.map((problem) => (
            <Card key={problem.id} className="shadow-md">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-xl">{problem.title}</CardTitle>
                    <p className="text-sm text-gray-500 mt-1">
                      Posted by: {problem.cto_name} | Institution: {problem.institution_name}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Posted on: {new Date(problem.created_at).toLocaleDateString()}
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

                {problem.solution_status && (
                  <div className="mb-4 p-3 bg-blue-50 rounded border border-blue-200">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-blue-800">Solution Status:</span>
                      <Badge className={`${
                        problem.solution_status === 'Draft' ? 'bg-gray-500' :
                        problem.solution_status === 'Submitted' ? 'bg-blue-500' :
                        problem.solution_status === 'Under Institution Review' ? 'bg-yellow-500' :
                        problem.solution_status === 'Revision Requested' ? 'bg-orange-500' :
                        problem.solution_status === 'Approved by Institution' ? 'bg-green-500' :
                        'bg-gray-400'
                      } text-white`}>
                        {problem.solution_status}
                      </Badge>
                      {problem.solution_revision && (
                        <Badge variant="outline">
                          Rev: {problem.solution_revision}
                        </Badge>
                      )}
                    </div>
                  </div>
                )}

                <Button
                  onClick={() => handleProvideSolution(problem)}
                  className="mt-4"
                  variant={problem.solution_status ? "outline" : "default"}
                >
                  {problem.solution_status ? "Edit Solution" : "Provide Solution"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Solution Form Modal */}
      {showSolutionForm && selectedProblem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>
                {existingSolution ? "Edit Solution" : "Provide Solution"}
              </CardTitle>
              <p className="text-sm text-gray-600">{selectedProblem.title}</p>
              {existingSolution && (
                <Badge className="w-fit mt-2">
                  {existingSolution.status} | Revision: {existingSolution.revision_number}
                </Badge>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="font-semibold mb-2 block">Solution Description *</label>
                <Textarea
                  placeholder="Enter your solution here..."
                  rows={8}
                  value={solutionText}
                  onChange={(e) => setSolutionText(e.target.value)}
                />
              </div>

              <div>
                <label className="font-semibold mb-2 block">Attachments (File URLs)</label>
                <Input
                  placeholder="Enter file URLs separated by commas"
                  value={attachments}
                  onChange={(e) => setAttachments(e.target.value)}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Enter URLs of documents, images, or other files
                </p>
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowSolutionForm(false);
                    setSelectedProblem(null);
                    setSolutionText("");
                    setAttachments("");
                    setExistingSolution(null);
                  }}
                >
                  Cancel
                </Button>
                {existingSolution && existingSolution.status === "Draft" && (
                  <Button
                    variant="destructive"
                    onClick={handleDeleteSolution}
                  >
                    Delete Draft
                  </Button>
                )}
                <Button
                  variant="outline"
                  onClick={() => handleSubmitSolution(true)}
                >
                  Save as Draft
                </Button>
                <Button onClick={() => handleSubmitSolution(false)}>
                  Submit Solution
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
