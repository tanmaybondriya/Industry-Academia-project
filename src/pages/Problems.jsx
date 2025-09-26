import ProblemCard from "../components/ProblemCard";
import { useAuth } from "../context/AuthContext";

const problemsData = [
  { id: 1, title: "AI Model for Predicting Equipment Failure", postedBy: "CTO_1", assignedTo: "Dr. Sharma" },
  { id: 2, title: "Blockchain for Supply Chain", postedBy: "CTO_2", assignedTo: "Prof. Iyer" },
];

function Problems() {
  const { user } = useAuth();

  let visibleProblems = problemsData;

  if (user?.role === "Faculty") {
    // Show only problems assigned to this faculty
    visibleProblems = problemsData.filter((p) => p.assignedTo === user.name);
  }

  if (user?.role === "CTO") {
    // Show only problems posted by this CTO
    visibleProblems = problemsData.filter((p) => p.postedBy === user.name);
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Available Problems</h2>
      <div className="grid gap-4">
        {visibleProblems.length === 0 ? (
          <p className="text-gray-500">No problems available for you.</p>
        ) : (
          visibleProblems.map((p) => <ProblemCard key={p.id} problem={p} />)
        )}
      </div>
    </div>
  );
}

export default Problems;
