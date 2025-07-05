import React from 'react';
import ReactMarkdown from 'react-markdown'; // Import ReactMarkdown
import remarkGfm from 'remark-gfm'; // Import remarkGfm for GitHub Flavored Markdown

interface SolutionDisplayProps {
  solution: {
    code: string;
    explanation: string;
    complexityAnalysis: string;
  } | null;
}

function SolutionDisplay({ solution }: SolutionDisplayProps) {
  if (!solution) return null;

  return (
    <div className="mt-8 p-6 bg-white rounded-lg shadow-xl border border-gray-200">
      <h3 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-purple-500 pb-2">Generated Solution</h3>

      {/* Solution Code */}
      <div className="mb-8">
        <h4 className="text-2xl font-semibold text-gray-800 mb-3">Java Code:</h4>
        <pre className="bg-gray-800 text-white p-4 rounded-md overflow-x-auto text-sm">
          <code>{solution.code}</code>
        </pre>
        <button
          onClick={() => {
            // Use document.execCommand('copy') for broader compatibility in iframes
            const textarea = document.createElement('textarea');
            textarea.value = solution.code;
            document.body.appendChild(textarea);
            textarea.select();
            try {
              document.execCommand('copy');
              alert('Code copied to clipboard!');
            } catch (err) {
              console.error('Failed to copy text: ', err);
              alert('Failed to copy code. Please copy manually.');
            }
            document.body.removeChild(textarea);
          }}
          className="mt-3 bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 px-4 rounded-md text-sm transition duration-300 ease-in-out transform hover:scale-105"
        >
          Copy Code
        </button>
      </div>

      {/* Explanation */}
      <div className="mb-8">
        <h4 className="text-2xl font-semibold text-gray-800 mb-3">Detailed Explanation:</h4>
        {/* Use ReactMarkdown to render the explanation */}
        <div className="prose max-w-none text-gray-700 leading-relaxed">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {solution.explanation}
          </ReactMarkdown>
        </div>
      </div>

      {/* Complexity Analysis */}
      <div>
        <h4 className="text-2xl font-semibold text-gray-800 mb-3">Time & Space Complexity:</h4>
        {/* Use ReactMarkdown to render the complexity analysis */}
        <div className="prose max-w-none text-gray-700 leading-relaxed">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {solution.complexityAnalysis}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}

export default SolutionDisplay;