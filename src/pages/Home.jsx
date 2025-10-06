import { Link } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

function Home() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-6">Industry–Academia Collaboration Platform</h1>
        <p className="mb-6 text-lg text-gray-700">
          Where CTOs meet faculty & students to solve real-world problems.
        </p>
        <div className="space-x-4">
          <Link to="/login" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
            Get Started
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">User Roles & Functions</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* CTO Card */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="bg-blue-50">
              <CardTitle className="text-xl text-blue-700">CTO</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  Post real-world industry problems
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  Specify required skills and expertise
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  View approved solutions from faculty
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  Access expert academic insights
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Institution Card */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="bg-green-50">
              <CardTitle className="text-xl text-green-700">Institution</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  Receive problems from industry
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  Assign problems to faculty members
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  Review and approve faculty solutions
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  Ensure quality control and standards
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Faculty Card */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="bg-purple-50">
              <CardTitle className="text-xl text-purple-700">Faculty</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  View assigned industry problems
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  Develop solutions using expertise
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  Submit solutions for review
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  Collaborate on real-world challenges
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Admin Card */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="bg-orange-50">
              <CardTitle className="text-xl text-orange-700">Admin</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="text-orange-600 mr-2">✓</span>
                  Manage platform users and roles
                </li>
                <li className="flex items-start">
                  <span className="text-orange-600 mr-2">✓</span>
                  Oversee all platform activities
                </li>
                <li className="flex items-start">
                  <span className="text-orange-600 mr-2">✓</span>
                  Monitor system health and usage
                </li>
                <li className="flex items-start">
                  <span className="text-orange-600 mr-2">✓</span>
                  Ensure platform compliance
                </li>
              </ul>
            </CardContent>
          </Card>

        </div>

        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold mb-4">How It Works</h3>
          <div className="flex justify-center items-center space-x-4 flex-wrap">
            <div className="bg-blue-100 px-4 py-2 rounded-lg">
              <p className="font-semibold">1. CTO Posts Problem</p>
            </div>
            <span className="text-2xl">→</span>
            <div className="bg-green-100 px-4 py-2 rounded-lg">
              <p className="font-semibold">2. Institution Assigns Faculty</p>
            </div>
            <span className="text-2xl">→</span>
            <div className="bg-purple-100 px-4 py-2 rounded-lg">
              <p className="font-semibold">3. Faculty Submits Solution</p>
            </div>
            <span className="text-2xl">→</span>
            <div className="bg-green-100 px-4 py-2 rounded-lg">
              <p className="font-semibold">4. Institution Reviews</p>
            </div>
            <span className="text-2xl">→</span>
            <div className="bg-blue-100 px-4 py-2 rounded-lg">
              <p className="font-semibold">5. CTO Views Solution</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Home;
