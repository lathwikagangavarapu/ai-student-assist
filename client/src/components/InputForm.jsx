/**
 * InputForm Component
 * Handles user input and mode selection
 */

import { useState } from 'react';

const InputForm = ({ onSubmit, isLoading }) => {
  const [prompt, setPrompt] = useState('');
  const [mode, setMode] = useState('explain');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onSubmit(prompt, mode);
    }
  };

  return (
    <form className="input-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="mode-select">Select Mode:</label>
        <select
          id="mode-select"
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          disabled={isLoading}
          className="mode-select"
        >
          <option value="explain">Explain a concept</option>
          <option value="mcq">Generate multiple-choice questions</option>
          <option value="summarize">Summarize text</option>
          <option value="improve">Improve writing quality</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="prompt-input">Your Input:</label>
        <textarea
          id="prompt-input"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={
            mode === 'explain'
              ? 'Enter a concept to explain...'
              : mode === 'mcq'
              ? 'Enter a topic for MCQ generation...'
              : mode === 'summarize'
              ? 'Enter text to summarize...'
              : 'Enter text to improve...'
          }
          disabled={isLoading}
          rows={6}
          className="prompt-input"
        />
      </div>

      <button
        type="submit"
        className="submit-btn"
        disabled={isLoading || !prompt.trim()}
      >
        {isLoading ? 'Generating...' : 'Generate Response'}
      </button>

      <style>{`
        .input-form {
          background: #fff;
          padding: 1.5rem;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .form-group {
          margin-bottom: 1rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: #333;
        }

        .mode-select {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 1rem;
          background: #fff;
          cursor: pointer;
        }

        .mode-select:focus {
          outline: none;
          border-color: #4a90d9;
        }

        .prompt-input {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 1rem;
          font-family: inherit;
          resize: vertical;
          min-height: 120px;
        }

        .prompt-input:focus {
          outline: none;
          border-color: #4a90d9;
        }

        .prompt-input:disabled,
        .mode-select:disabled {
          background: #f5f5f5;
          cursor: not-allowed;
        }

        .submit-btn {
          width: 100%;
          padding: 0.875rem;
          background: #4a90d9;
          color: #fff;
          border: none;
          border-radius: 4px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }

        .submit-btn:hover:not(:disabled) {
          background: #357abd;
        }

        .submit-btn:disabled {
          background: #ccc;
          cursor: not-allowed;
        }
      `}</style>
    </form>
  );
};

export default InputForm;
