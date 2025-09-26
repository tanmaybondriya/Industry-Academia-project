import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function ProblemCard({ problem }) {
  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle>{problem.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">Posted by: {problem.postedBy}</p>
        <p className={`text-sm ${problem.confidential ? "text-red-500" : "text-green-600"}`}>
          {problem.confidential ? "Confidential (NDA Required)" : "Open for Publication"}
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="default">Apply</Button>
      </CardFooter>
    </Card>
  );
}

export default ProblemCard;
