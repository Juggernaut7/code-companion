import React, { useState } from 'react';
import Button from '../common/Button';
import { Send } from 'lucide-react';
import { generateCode } from '../../utils/hfApi';

function PromptInput({ onCodeGenerated }) {
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setError("Please enter a prompt to generate code.");
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const generatedCode = await generateCode(prompt);
      onCodeGenerated(generatedCode);
    } catch (err) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
      <h2 className="text-xl font-semibold mb-4 text-gray-200">
        Generate Code with AI
      </h2>
      <form className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4" onSubmit={handleSubmit}>
        <textarea
          placeholder="Describe the component you want to build (e.g., 'a responsive navbar with a dark theme and a login button')."
          className="flex-1 bg-gray-700 border border-gray-600 rounded-lg p-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[120px]"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={isLoading}
        />
        <Button 
          type="submit" 
          className="flex items-center justify-center bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300"
          disabled={isLoading}
        >
          {isLoading ? (
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <>
              <Send className="mr-2" size={18} /> Generate
            </>
          )}
        </Button>
      </form>
      {error && (
        <p className="text-red-400 mt-4 text-sm">{error}</p>
      )}
    </div>
  );
}

export default PromptInput;