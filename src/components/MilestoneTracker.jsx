import { Progress } from "@/components/ui/progress";

function MilestoneTracker({ milestones }) {
  const total = milestones.length;
  const completed = milestones.filter((m) => m.status === "Completed").length;
  const percent = Math.round((completed / total) * 100);

  return (
    <div>
      <div className="mb-4">
        <Progress value={percent} className="h-3" />
        <p className="text-sm text-gray-600 mt-1">{percent}% Completed</p>
      </div>
      <ul>
        {milestones.map((m) => (
          <li key={m.id} className="p-2 border-b">
            <span className="font-semibold">{m.stage}:</span>{" "}
            <span
              className={`${
                m.status === "Completed"
                  ? "text-green-600"
                  : m.status === "In Progress"
                  ? "text-yellow-600"
                  : "text-gray-500"
              }`}
            >
              {m.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default MilestoneTracker;
