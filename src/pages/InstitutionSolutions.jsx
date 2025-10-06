import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function InstitutionSolutions() {
  const [solutions, setSolutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedSolution, setSelectedSolution] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Get logged-in institution data from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const institutionId = user.institution_id;

  useEffect(() => {
    if (institutionId) {
      fetchSolutions();
    } else {
      setError("Institution ID not found. Please login again.");
      setLoading(false);
    }
  }, [institutionId]);

  const fetchSolutions = async () => {
    try {
      const response = await fetch(
        `http://localhost:3001/api/solutions/institution/${institutionId}`
      );
      const data = await response.json();
      setSolutions(data);
    } catch (err) {
      setError("Failed to fetch solutions");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (solutionId, newStatus) => {
    try {
      const response = await fetch(
        `http://localhost:3001/api/solutions/${solutionId}/status`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: newStatus })
        }
      );

      const data = await response.json();
      if (data.success) {
        alert(`Solution ${newStatus === 'Approved by Institution' ? 'approved' : 'sent for revision'} successfully!`);
        fetchSolutions(); // Refresh the list
        setShowDetailModal(false);
      } else {
        alert("Failed to update solution status");
      }
    } catch (err) {
      console.error("Error updating status:", err);
      alert("Error updating solution status");
    }
  };

  const handleViewSolution = (solution) => {
    setSelectedSolution(solution);
    setShowDetailModal(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Draft":
        return "bg-gray-400";
      case "Submitted":
        return "bg-blue-500";
      case "Under Institution Review":
        return "bg-yellow-500";
      case "Revision Requested":
        return "bg-orange-500";
      case "Approved by Institution":
        return "bg-green-500";
      default:
        return "bg-gray-400";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-2xl">
            Solutions Review - {user.institution_name}
          </CardTitle>
          <p className="text-gray-600">
            Review and approve solutions submitted by faculty members
          </p>
        </CardHeader>
      </Card>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {solutions.length === 0 ? (
        <Card>
          <CardContent className="p-6">
            <p className="text-center text-gray-500">
              No solutions submitted yet.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {solutions.map((solution) => (
            <Card key={solution.id} className="shadow-md">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-xl">
                      {solution.problem_title}
                    </CardTitle>
                    <p className="text-sm text-gray-500 mt-1">
                      Faculty: {solution.faculty_name} ({solution.department})
                    </p>
                    <p className="text-sm text-gray-500">
                      CTO: {solution.cto_name}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Submitted: {solution.submitted_at ? new Date(solution.submitted_at).toLocaleDateString() : 'Not yet submitted'}
                    </p>
                    <p className="text-xs text-gray-400">
                      Last Updated: {new Date(solution.updated_at).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge className={`${getStatusColor(solution.status)} text-white`}>
                    {solution.status} | Rev: {solution.revision_number}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4 line-clamp-3">
                  {solution.solution_text}
                </p>

                <div className="flex gap-2 mt-4">
                  <Button
                    variant="outline"
                    onClick={() => handleViewSolution(solution)}
                  >
                    View Details
                  </Button>
                  {(solution.status === "Submitted" || solution.status === "Under Institution Review") && (
                    <>
                      <Button
                        onClick={() => handleStatusUpdate(solution.id, "Approved by Institution")}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        Approve
                      </Button>
                      <Button
                        onClick={() => handleStatusUpdate(solution.id, "Revision Requested")}
                        className="bg-orange-500 hover:bg-orange-600"
                      >
                        Request Revision
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Solution Detail Modal */}
      {showDetailModal && selectedSolution && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>{selectedSolution.problem_title}</CardTitle>
              <div className="flex gap-2 mt-2">
                <Badge className={`${getStatusColor(selectedSolution.status)} text-white`}>
                  {selectedSolution.status}
                </Badge>
                <Badge variant="outline">
                  Revision: {selectedSolution.revision_number}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Problem Description:</h3>
                <p className="text-gray-700">{selectedSolution.problem_description}</p>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold mb-2">Faculty Information:</h3>
                <p className="text-gray-700">
                  Name: {selectedSolution.faculty_name}
                  <br />
                  Department: {selectedSolution.department}
                </p>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold mb-2">Solution:</h3>
                <p className="text-gray-700 whitespace-pre-wrap">
                  {selectedSolution.solution_text}
                </p>
              </div>

              {selectedSolution.attachments && (
                <div className="border-t pt-4">
                  <h3 className="font-semibold mb-2">Attachments:</h3>
                  <div className="space-y-1">
                    {selectedSolution.attachments.split(',').map((url, index) => (
                      <a
                        key={index}
                        href={url.trim()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline block"
                      >
                        {url.trim()}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-t pt-4">
                <h3 className="font-semibold mb-2">Timeline:</h3>
                <p className="text-sm text-gray-600">
                  Submitted: {selectedSolution.submitted_at ? new Date(selectedSolution.submitted_at).toLocaleString() : 'Not yet submitted'}
                  <br />
                  Last Updated: {new Date(selectedSolution.updated_at).toLocaleString()}
                  {selectedSolution.institution_review_date && (
                    <>
                      <br />
                      Reviewed: {new Date(selectedSolution.institution_review_date).toLocaleString()}
                    </>
                  )}
                </p>
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowDetailModal(false);
                    setSelectedSolution(null);
                  }}
                >
                  Close
                </Button>
                {(selectedSolution.status === "Submitted" || selectedSolution.status === "Under Institution Review") && (
                  <>
                    <Button
                      onClick={() => handleStatusUpdate(selectedSolution.id, "Approved by Institution")}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      Approve Solution
                    </Button>
                    <Button
                      onClick={() => handleStatusUpdate(selectedSolution.id, "Revision Requested")}
                      className="bg-orange-500 hover:bg-orange-600"
                    >
                      Request Revision
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
