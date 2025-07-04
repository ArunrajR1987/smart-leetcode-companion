import React, { useState } from 'react';
import ProblemSolver from './components/ProblemSolver';
import SolutionDisplay from './components/SolutionDisplay';

function App() {
  const [solution, setSolution] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSolve = async (problemDetails: any) => {
    setLoading(true);
    setError(null);
    setSolution(null); // Clear previous solution

    try {
      // Replace with your actual backend API URL
      const response = await fetch('http://localhost:8080/api/solve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Add API key or auth token if your backend requires it
        },
        body: JSON.stringify(problemDetails),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to get solution from backend.');
      }

      const data = await response.json();
      setSolution(data);
    } catch (err: any) {
      console.error("Error solving problem:", err);
      setError(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col space-y-8">
      <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-8">
        Get Your LeetCode Solutions Powered by AI
      </h2>
      <ProblemSolver onSolve={handleSolve} loading={loading} />
      {loading && (
        <div className="text-center text-lg text-purple-600 font-medium mt-4">
          Generating solution... This might take a moment.
        </div>
      )}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md relative mt-4" role="alert">
          <strong className="font-bold">Error:</strong>
          <span className="block sm:inline ml-2">{error}</span>
        </div>
      )}
      {solution && <SolutionDisplay solution={solution} />}
    </div>
  );
}

export default App;