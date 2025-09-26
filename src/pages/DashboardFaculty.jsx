import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import MilestoneTracker from "../components/MilestoneTracker";
import FileUpload from "../components/FileUpload";
import { useState } from "react";

function DashboardFaculty() {
  const milestones = [
    { id: 1, stage: "Approach Note", status: "Completed" },
    { id: 2, stage: "Prototype", status: "In Progress" },
    { id: 3, stage: "Consultancy Report", status: "Pending" },
  ];

  const [evidence, setEvidence] = useState([]);

  const handleUpload = (files) => {
    setEvidence((prev) => [...prev, ...files.map((f) => f.name)]);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle>Faculty Dashboard</CardTitle></CardHeader>
        <CardContent>
          <MilestoneTracker milestones={milestones} />
        </CardContent>
      </Card>

      <FileUpload onUpload={handleUpload} />

      <Card>
        <CardHeader><CardTitle>Uploaded Evidence</CardTitle></CardHeader>
        <CardContent>
          {evidence.length === 0 ? (
            <p className="text-gray-500">No evidence uploaded yet.</p>
          ) : (
            <ul className="list-disc list-inside text-gray-700">
              {evidence.map((file, i) => <li key={i}>{file}</li>)}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default DashboardFaculty;
