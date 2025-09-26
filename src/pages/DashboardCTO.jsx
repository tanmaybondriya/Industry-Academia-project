import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useAuth } from "../context/AuthContext";

function DashboardCTO() {
  const { user } = useAuth();

  const [institutionList] = useState([
    "IIT Delhi",
    "NIT Trichy",
    "Amity University",
    "BITS Pilani",
  ]);

  const [problems, setProblems] = useState([]);

  const [newProblem, setNewProblem] = useState({
    title: "",
    description: "",
    requiredSkills: "",
    sharedWithInstitutions: [],
  });

  const handleCreateProblem = (e) => {
    e.preventDefault();
    if (!newProblem.title.trim()) return;

    const newEntry = {
      id: problems.length + 1,
      title: newProblem.title,
      description: newProblem.description,
      postedBy: user.name,
      requiredSkills: newProblem.requiredSkills
        .split(",")
        .map((s) => s.trim()),
      sharedWithInstitutions: newProblem.sharedWithInstitutions || [],
      assignedTo: null,
    };
    setProblems([...problems, newEntry]);
    setNewProblem({
      title: "",
      description: "",
      requiredSkills: "",
      sharedWithInstitutions: [],
    });
  };

  return (
    <div className="space-y-8">
      {/* Form */}
      <Card>
        <CardHeader>
          <CardTitle>Create New Problem</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreateProblem} className="space-y-4">
            <Input
              placeholder="Problem Title"
              value={newProblem.title}
              onChange={(e) =>
                setNewProblem({ ...newProblem, title: e.target.value })
              }
            />
            <Textarea
              placeholder="Problem Description"
              value={newProblem.description}
              onChange={(e) =>
                setNewProblem({ ...newProblem, description: e.target.value })
              }
            />
            <Input
              placeholder="Required Skills (comma separated)"
              value={newProblem.requiredSkills}
              onChange={(e) =>
                setNewProblem({ ...newProblem, requiredSkills: e.target.value })
              }
            />
            <label className="block text-sm font-medium">
              Share With Institutions
            </label>
            <select
              multiple
              value={newProblem.sharedWithInstitutions}
              onChange={(e) =>
                setNewProblem({
                  ...newProblem,
                  sharedWithInstitutions: Array.from(
                    e.target.selectedOptions,
                    (opt) => opt.value
                  ),
                })
              }
              className="border p-2 rounded w-full h-28"
            >
              {institutionList.map((inst) => (
                <option key={inst} value={inst}>
                  {inst}
                </option>
              ))}
            </select>
            <Button type="submit">Add Problem</Button>
          </form>
        </CardContent>
      </Card>

      {/* Posted Problems */}
      <Card>
        <CardHeader>
          <CardTitle>My Posted Problems</CardTitle>
        </CardHeader>
        <CardContent>
          {problems.length === 0 ? (
            <p className="text-gray-500">No problems posted yet.</p>
          ) : (
            <ul className="space-y-4">
              {problems.map((p) => (
                <li key={p.id} className="p-3 border rounded">
                  <p className="font-semibold">{p.title}</p>
                  <p className="text-sm text-gray-600">{p.description}</p>
                  <p className="text-xs text-gray-500">
                    Required Skills: {p.requiredSkills.join(", ")}
                  </p>
                  <p className="text-xs text-gray-500">
                    Shared with: {p.sharedWithInstitutions.join(", ")}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default DashboardCTO;
