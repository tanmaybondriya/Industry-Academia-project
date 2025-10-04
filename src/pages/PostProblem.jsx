import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function PostProblem() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState("");
  const [institutionId, setInstitutionId] = useState("");
  const [status, setStatus] = useState("Open");
  const [institutions, setInstitutions] = useState([]);
  const [myProblems, setMyProblems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Get CTO info from localStorage
  const ctoUser = JSON.parse(localStorage.getItem('user') || '{}');
  const ctoId = ctoUser.cto_id || ctoUser.ctoId;
  const ctoName = ctoUser.name;

  // Fetch institutions on component mount
  useEffect(() => {
    fetchInstitutions();
    if (ctoId) {
      fetchMyProblems();
    }
  }, [ctoId]);

  const fetchInstitutions = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/institutions/list');
      const data = await response.json();
      setInstitutions(data);
    } catch (err) {
      console.error('Error fetching institutions:', err);
    }
  };

  const fetchMyProblems = async () => {
    try {
      const response = await fetch(`http://localhost:3001/api/problems/my-problems/${ctoId}`);
      const data = await response.json();
      setMyProblems(data);
    } catch (err) {
      console.error('Error fetching problems:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    if (!ctoId || !ctoName) {
      setError("Please login as CTO first");
      setLoading(false);
      return;
    }

    if (!title || !description || !skills || !institutionId) {
      setError("Please fill all required fields");
      setLoading(false);
      return;
    }

    try {
      // Convert comma-separated skills to array
      const skillsArray = skills.split(',').map(skill => skill.trim()).filter(skill => skill);

      const problemData = {
        title,
        description,
        requiredSkills: skillsArray,
        institutionId: parseInt(institutionId),
        postedByCtoId: ctoId,
        postedByName: ctoName,
        status
      };

      let response;
      if (editingId) {
        // Update existing problem
        response = await fetch(`http://localhost:3001/api/problems/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(problemData)
        });
      } else {
        // Create new problem
        response = await fetch('http://localhost:3001/api/problems', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(problemData)
        });
      }

      if (response.ok) {
        setSuccess(editingId ? "Problem updated successfully!" : "Problem posted successfully!");
        resetForm();
        fetchMyProblems();
      } else {
        setError("Failed to save problem");
      }
    } catch (err) {
      setError("Network error. Please check if backend is running.");
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async (problemId) => {
    try {
      const response = await fetch(`http://localhost:3001/api/problems/${problemId}`);
      const problem = await response.json();

      setEditingId(problemId);
      setTitle(problem.title);
      setDescription(problem.description);

      // Parse skills properly
      const skillsArray = typeof problem.required_skills === 'string'
        ? JSON.parse(problem.required_skills)
        : problem.required_skills;
      setSkills(skillsArray.join(', '));

      setInstitutionId(problem.institution_id.toString());
      setStatus(problem.status);

      // Scroll to form
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Error fetching problem:', err);
      setError("Failed to load problem for editing");
    }
  };

  const handleDelete = async (problemId) => {
    if (!window.confirm("Are you sure you want to delete this problem?")) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:3001/api/problems/${problemId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setSuccess("Problem deleted successfully!");
        fetchMyProblems();
      } else {
        setError("Failed to delete problem");
      }
    } catch (err) {
      console.error('Error deleting problem:', err);
      setError("Network error while deleting");
    }
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setSkills("");
    setInstitutionId("");
    setStatus("Open");
    setEditingId(null);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Create/Edit Problem Form */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>{editingId ? "Edit Problem" : "Create New Problem"}</CardTitle>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="text"
              placeholder="Problem Title *"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <Textarea
              placeholder="Problem Description *"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
              required
            />

            <Input
              type="text"
              placeholder="Required Skills (comma separated) *"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              required
            />

            <div>
              <label className="block text-sm font-medium mb-2">Share With Institution *</label>
              <select
                className="w-full p-2 border rounded"
                value={institutionId}
                onChange={(e) => setInstitutionId(e.target.value)}
                required
              >
                <option value="">Select Institution</option>
                {institutions.map(inst => (
                  <option key={inst.id} value={inst.id}>
                    {inst.name} ({inst.type})
                  </option>
                ))}
              </select>
            </div>

            {editingId && (
              <div>
                <label className="block text-sm font-medium mb-2">Status</label>
                <select
                  className="w-full p-2 border rounded"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="Open">Open</option>
                  <option value="Assigned">Assigned</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
            )}

            <div className="flex gap-2">
              <Button type="submit" disabled={loading} className="flex-1">
                {loading ? "Saving..." : editingId ? "Update Problem" : "Add Problem"}
              </Button>
              {editingId && (
                <Button type="button" onClick={resetForm} className="bg-gray-500 hover:bg-gray-600">
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* My Posted Problems */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>My Posted Problems</CardTitle>
        </CardHeader>
        <CardContent>
          {myProblems.length === 0 ? (
            <p className="text-gray-500">No problems posted yet.</p>
          ) : (
            <div className="space-y-4">
              {myProblems.map(problem => (
                <div key={problem.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg">{problem.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{problem.description}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      problem.status === 'Open' ? 'bg-green-100 text-green-800' :
                      problem.status === 'Assigned' ? 'bg-blue-100 text-blue-800' :
                      problem.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                      problem.status === 'Completed' ? 'bg-purple-100 text-purple-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {problem.status}
                    </span>
                  </div>

                  <div className="mt-3 space-y-1 text-sm text-gray-700">
                    <p><strong>Skills:</strong> {
                      typeof problem.required_skills === 'string'
                        ? JSON.parse(problem.required_skills).join(', ')
                        : problem.required_skills.join(', ')
                    }</p>
                    <p><strong>Institution:</strong> {problem.institution_name}</p>
                    <p><strong>Posted:</strong> {formatDate(problem.created_at)}</p>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <Button
                      onClick={() => handleEdit(problem.id)}
                      className="bg-blue-500 hover:bg-blue-600"
                      size="sm"
                    >
                      Edit
                    </Button>
                    <Button
                      onClick={() => handleDelete(problem.id)}
                      className="bg-red-500 hover:bg-red-600"
                      size="sm"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default PostProblem;