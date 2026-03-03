/**
 * App Component - Main application component
 * Manages state and coordinates between child components
 */

import { useState } from 'react';
import InputForm from './components/InputForm';
import ResponseDisplay from './components/ResponseDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { generateResponse } from './services/api';

function App() {
  // State management
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);
  const [currentMode, setCurrentMode] = useState('explain');

  /**
   * Handle form submission
   * @param {string} prompt - User input
   * @param {string} mode - Selected mode
   */
  const handleSubmit = async (prompt, mode) => {
    // Reset states
    setIsLoading(true);
    setError(null);
    setResponse(null);
    setCurrentMode(mode);

    try {
      // Call API
      const result = await generateResponse(prompt, mode);
      
      if (result.success) {
        setResponse(result.data);
      } else {
        setError(result.message || 'Failed to generate response');
      }
    } catch (err) {
      // Handle error
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>OneVarsity AI Student Assistant</h1>
        <p>Your AI-powered learning companion</p>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="form-section">
            <InputForm onSubmit={handleSubmit} isLoading={isLoading} />
          </div>

          <div className="response-section">
            {isLoading ? (
              <LoadingSpinner />
            ) : (
              <ResponseDisplay 
                response={response} 
                mode={currentMode}
                error={error}
              />
            )}
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>Powered by Google Gemini API</p>
      </footer>

      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 
            'Helvetica Neue', Arial, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          color: #333;
        }
        
        .app {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        
        .app-header {
          background: rgba(255, 255, 255, 0.95);
          padding: 1.5rem 2rem;
          text-align: center;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        
        .app-header h1 {
          color: #4a5568;
          font-size: 1.75rem;
          margin-bottom: 0.25rem;
        }
        
        .app-header p {
          color: #718096;
          font-size: 0.9rem;
        }
        
        .app-main {
          flex: 1;
          padding: 2rem;
        }
        
        .container {
          max-width: 900px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        
        @media (min-width: 768px) {
          .container {
            grid-template-columns: 1fr 1fr;
          }
        }
        
        .form-section,
        .response-section {
          width: 100%;
        }
        
        .app-footer {
          background: rgba(255, 255, 255, 0.9);
          padding: 1rem;
          text-align: center;
        }
        
        .app-footer p {
          color: #718096;
          font-size: 0.85rem;
        }
      `}</style>
    </div>
  );
}

export default App;
