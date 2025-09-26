import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold mb-6">Industry–Academia Collaboration Platform</h1>
      <p className="mb-6 text-lg text-gray-700">
        Where CTOs meet faculty & students to solve real-world problems.
      </p>
      <div className="space-x-4">
        <Link to="/post-problem" className="bg-blue-600 text-white px-4 py-2 rounded">Post a Problem</Link>
        <Link to="/problems" className="bg-green-600 text-white px-4 py-2 rounded">View Problems</Link>
      </div>
    </div>
  );
}
export default Home;
