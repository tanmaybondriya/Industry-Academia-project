import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function PostProblem() {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [confidential, setConfidential] = useState(false);


  const handleSubmit = (e) => {
    e.preventDefault();
    const newProblem = {
      id: Date.now(),
      title,
      description,
      postedBy: user.name,   // 👈 identify CTO
      assignedTo: null,
    };
    // save to state or backend
  };
  
  return (
    <Card className="max-w-lg mx-auto shadow-lg">
      <CardHeader><CardTitle>Post a Problem</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            placeholder="Problem Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Textarea
            placeholder="Problem Details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            rows="4"
          />
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={confidential}
              onChange={(e) => setConfidential(e.target.checked)}
            />
            <span>Confidential Problem (NDA required)</span>
          </label>
          <Button type="submit">Submit</Button>
        </form>
      </CardContent>
      <CardFooter>
        <p className="text-xs text-gray-500">
          Confidential problems will only be shared with approved faculty (IIT/IIM/IISc/NIT).
        </p>
      </CardFooter>
    </Card>
  );
}

export default PostProblem;

