import React, { useState } from 'react';

interface ProblemSolverProps {
  onSolve: (problemDetails: any) => void;
  loading: boolean;
}

function ProblemSolver({ onSolve, loading }: ProblemSolverProps) {
  const [problemUrl, setProblemUrl] = useState('');
  const [problemDescription, setProblemDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!problemUrl && !problemDescription) {
      alert('Please enter either a LeetCode Problem URL/ID or a detailed problem description.');
      return;
    }
    onSolve({ problemUrl, problemDescription });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-6 bg-white rounded-lg shadow-md border border-gray-200">
      <div className="mb-4">
        <label htmlFor="problemUrl" className="block text-gray-700 text-sm font-bold mb-2">
          LeetCode Problem URL or ID (e.g., "Two Sum" or "https://leetcode.com/problems/two-sum/")
        </label>
        <input
          type="text"
          id="problemUrl"
          className="shadow appearance-none border rounded-md w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200"
          placeholder="Enter problem URL or ID"
          value={problemUrl}
          onChange={(e) => setProblemUrl(e.target.value)}
          disabled={loading}
        />
      </div>

      <div className="flex items-center justify-center text-gray-500 text-sm font-medium">
        — OR —
      </div>

      <div className="mb-6">
        <label htmlFor="problemDescription" className="block text-gray-700 text-sm font-bold mb-2">
          Detailed Problem Description (if no URL/ID)
        </label>
        <textarea
          id="problemDescription"
          rows={8}
          className="shadow appearance-none border rounded-md w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200 resize-y"
          placeholder="Paste the full LeetCode problem description here, including examples and constraints."
          value={problemDescription}
          onChange={(e) => setProblemDescription(e.target.value)}
          disabled={loading}
        ></textarea>
      </div>

      <button
        type="submit"
        className={`w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-75 transition duration-300 ease-in-out transform hover:scale-105 ${
          loading ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        disabled={loading}
      >
        {loading ? 'Solving...' : 'Solve LeetCode Problem'}
      </button>
    </form>
  );
}

export default ProblemSolver;