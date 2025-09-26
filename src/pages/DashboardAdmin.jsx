import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

function DashboardAdmin() {
  const [facultyList] = useState(["Dr. Sharma", "Prof. Iyer", "Dr. Mehta"]);
  const [ctoList] = useState(["CTO_1", "CTO_2", "CTO_3"]);

  const [problems, setProblems] = useState([
    { id: 1, title: "AI Model for Predicting Equipment Failure", description: "Develop AI to predict machine breakdowns.", postedBy: "CTO_1", assignedTo: null },
    { id: 2, title: "Blockchain for Supply Chain", description: "Improve transparency with blockchain.", postedBy: "CTO_2", assignedTo: null },
    { id: 3, title: "IoT for Smart Campus", description: "Deploy IoT sensors for automation.", postedBy: "CTO_1", assignedTo: "Dr. Sharma" },
  ]);

  const [newProblem, setNewProblem] = useState({ title: "", description: "", postedBy: "" });
  const [selectedCTO, setSelectedCTO] = useState("All");

  // Create new problem
  const handleCreateProblem = (e) => {
    e.preventDefault();
    if (!newProblem.title.trim() || !newProblem.postedBy.trim()) return;

    const newEntry = {
      id: problems.length + 1,
      title: newProblem.title,
      description: newProblem.description,
      postedBy: newProblem.postedBy,
      assignedTo: null,
    };
    setProblems([...problems, newEntry]);
    setNewProblem({ title: "", description: "", postedBy: "" });
  };

  // Assign problem
  const assignProblem = (problemId, facultyName) => {
    setProblems((prev) =>
      prev.map((p) => (p.id === problemId ? { ...p, assignedTo: facultyName } : p))
    );
  };

  // Apply CTO filter
  const filteredProblems =
    selectedCTO === "All"
      ? problems
      : problems.filter((p) => p.postedBy === selectedCTO);

  return (
    <div className="space-y-8">
      {/* Create Problem */}
      <Card>
        <CardHeader>
          <CardTitle>Create New Problem</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreateProblem} className="space-y-4">
            <Input
              placeholder="Problem Title"
              value={newProblem.title}
              onChange={(e) => setNewProblem({ ...newProblem, title: e.target.value })}
            />
            <Textarea
              placeholder="Problem Description"
              value={newProblem.description}
              onChange={(e) => setNewProblem({ ...newProblem, description: e.target.value })}
            />
            <select
              value={newProblem.postedBy}
              onChange={(e) => setNewProblem({ ...newProblem, postedBy: e.target.value })}
              className="border p-2 rounded w-full"
            >
              <option value="" disabled>
                Select CTO
              </option>
              {ctoList.map((cto) => (
                <option key={cto} value={cto}>
                  {cto}
                </option>
              ))}
            </select>
            <Button type="submit">Add Problem</Button>
          </form>
        </CardContent>
      </Card>

      {/* Filter by CTO */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Problems by CTO</CardTitle>
        </CardHeader>
        <CardContent>
          <select
            value={selectedCTO}
            onChange={(e) => setSelectedCTO(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="All">All</option>
            {ctoList.map((cto) => (
              <option key={cto} value={cto}>
                {cto}
              </option>
            ))}
          </select>
        </CardContent>
      </Card>

      {/* Problems List */}
      <Card>
        <CardHeader>
          <CardTitle>Assign Problems</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {filteredProblems.map((problem) => (
              <li
                key={problem.id}
                className="p-3 border rounded flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold">{problem.title}</p>
                  <p className="text-sm text-gray-600">{problem.description}</p>
                  <p className="text-sm text-gray-500">
                    Posted by: {problem.postedBy} | Assigned to:{" "}
                    {problem.assignedTo || "Not Assigned"}
                  </p>
                </div>
                <select
                  onChange={(e) => assignProblem(problem.id, e.target.value)}
                  defaultValue=""
                  className="border p-2 rounded"
                >
                  <option value="" disabled>
                    Assign to faculty
                  </option>
                  {facultyList.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

export default DashboardAdmin;
