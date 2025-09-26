import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

function DashboardInstitution() {
  const { user } = useAuth();

  const facultyList = [
    { name: "Dr. Sharma", skills: ["Machine Learning", "Optimization"] },
    { name: "Prof. Iyer", skills: ["IoT", "Embedded Systems"] },
    { name: "Dr. Mehta", skills: ["Data Analytics", "AI"] },
  ];

  const [problems, setProblems] = useState([
    {
      id: 1,
      title: "AI Model for Predicting Equipment Failure",
      description: "Develop AI to predict machine breakdowns.",
      postedBy: "CTO_1",
      requiredSkills: ["Machine Learning", "IoT"],
      sharedWithInstitutions: ["IIT Delhi"],
      assignedTo: null,
    },
    {
      id: 2,
      title: "Blockchain for Supply Chain",
      description: "Improve transparency with blockchain.",
      postedBy: "CTO_2",
      requiredSkills: ["Blockchain", "Data Analytics"],
      sharedWithInstitutions: ["NIT Trichy"],
      assignedTo: null,
    },
  ]);

  // match score calc
  const matchFaculty = (problem, faculty) => {
    const overlap = problem.requiredSkills.filter((skill) =>
      faculty.skills.includes(skill)
    );
    const score = (overlap.length / problem.requiredSkills.length) * 100;
    return { score, overlap };
  };

  const assignProblem = (problemId, facultyName) => {
    setProblems((prev) =>
      prev.map((p) =>
        p.id === problemId ? { ...p, assignedTo: facultyName } : p
      )
    );
  };

  const visibleProblems = problems.filter((p) =>
    p.sharedWithInstitutions.includes(user?.institution)
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>
            Problems Shared With {user?.institution}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {visibleProblems.length === 0 ? (
            <p className="text-gray-500">No problems shared yet.</p>
          ) : (
            <ul className="space-y-6">
              {visibleProblems.map((problem) => (
                <li key={problem.id} className="p-3 border rounded">
                  <p className="font-semibold">{problem.title}</p>
                  <p className="text-sm text-gray-600">
                    {problem.description}
                  </p>
                  <p className="text-xs text-gray-500">
                    Required Skills: {problem.requiredSkills.join(", ")}
                  </p>
                  <p className="text-xs text-gray-500">
                    Assigned to: {problem.assignedTo || "Not yet assigned"}
                  </p>

                  {/* Recommended Faculty */}
                  <div className="mt-2">
                    <p className="font-medium text-sm">Recommended Faculty:</p>
                    {facultyList.map((f) => {
                      const { score, overlap } = matchFaculty(problem, f);
                      return score > 0 ? (
                        <div
                          key={f.name}
                          className="flex justify-between items-center border-b py-1"
                        >
                          <span>
                            {f.name} – {score.toFixed(0)}% match (
                            {overlap.join(", ")})
                          </span>
                          <Button
                            size="sm"
                            onClick={() => assignProblem(problem.id, f.name)}
                          >
                            Assign
                          </Button>
                        </div>
                      ) : null;
                    })}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default DashboardInstitution;
