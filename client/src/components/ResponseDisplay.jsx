/**
 * ResponseDisplay Component
 * Displays AI response with proper formatting for different modes
 */

const ResponseDisplay = ({ response, mode, error }) => {
  // Render error state
  if (error) {
    return (
      <div className="response-display error">
        <div className="error-icon">⚠️</div>
        <h3>Error</h3>
        <p>{error}</p>
        
        <style>{`
          .response-display.error {
            background: #fff5f5;
            border: 1px solid #ffcccc;
            border-radius: 8px;
            padding: 1.5rem;
            text-align: center;
          }
          
          .error-icon {
            font-size: 2rem;
            margin-bottom: 0.5rem;
          }
          
          .response-display.error h3 {
            color: #d32f2f;
            margin: 0 0 0.5rem 0;
          }
          
          .response-display.error p {
            color: #666;
            margin: 0;
          }
        `}</style>
      </div>
    );
  }

  // Render empty state
  if (!response) {
    return (
      <div className="response-display empty">
        <p>Your response will appear here...</p>
        
        <style>{`
          .response-display.empty {
            background: #f9f9f9;
            border: 2px dashed #ddd;
            border-radius: 8px;
            padding: 2rem;
            text-align: center;
          }
          
          .response-display.empty p {
            color: #999;
            margin: 0;
          }
        `}</style>
      </div>
    );
  }

  // For MCQ mode, render questions
  if (mode === 'mcq' && response.questions) {
    return (
      <div className="response-display mcq">
        <h3>Generated Questions</h3>
        
        {response.questions.length === 0 ? (
          <p className="no-questions">No questions could be generated for this topic.</p>
        ) : (
          <div className="questions-list">
            {response.questions.map((q, index) => (
              <div key={index} className="question-item">
                <p className="question-text">
                  <strong>Q{index + 1}:</strong> {q.question}
                </p>
                <ul className="options-list">
                  {q.options.map((option, optIndex) => (
                    <li 
                      key={optIndex} 
                      className={option === q.correctAnswer ? 'correct' : ''}
                    >
                      {option}
                      {option === q.correctAnswer && <span className="badge">✓</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        
        <style>{`
          .response-display.mcq {
            background: #fff;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            padding: 1.5rem;
          }
          
          .response-display.mcq h3 {
            margin: 0 0 1rem 0;
            color: #333;
          }
          
          .no-questions {
            color: #666;
            font-style: italic;
          }
          
          .questions-list {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
          }
          
          .question-item {
            padding: 1rem;
            background: #f9f9f9;
            border-radius: 6px;
          }
          
          .question-text {
            margin: 0 0 0.75rem 0;
            color: #333;
          }
          
          .options-list {
            list-style: none;
            padding: 0;
            margin: 0;
          }
          
          .options-list li {
            padding: 0.5rem 0.75rem;
            margin-bottom: 0.25rem;
            background: #fff;
            border: 1px solid #ddd;
            border-radius: 4px;
            position: relative;
          }
          
          .options-list li.correct {
            background: #e8f5e9;
            border-color: #4caf50;
            font-weight: 500;
          }
          
          .badge {
            position: absolute;
            right: 0.75rem;
            color: #4caf50;
            font-weight: bold;
          }
        `}</style>
      </div>
    );
  }

  // For other modes, render text response
  return (
    <div className="response-display text">
      <h3>Response</h3>
      <div className="response-content">
        {response.split('\n').map((line, index) => {
          // Handle bullet points
          if (line.trim().startsWith('-') || line.trim().startsWith('•')) {
            return <li key={index}>{line}</li>;
          }
          // Handle numbered lists
          if (/^\d+\.\s/.test(line.trim())) {
            return <li key={index}>{line}</li>;
          }
          // Handle headings
          if (line.trim().endsWith(':') && line.length < 50) {
            return <h4 key={index}>{line}</h4>;
          }
          // Regular paragraph
          return line.trim() ? <p key={index}>{line}</p> : <br key={index} />;
        })}
      </div>
      
      <style>{`
        .response-display.text {
          background: #fff;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          padding: 1.5rem;
        }
        
        .response-display.text h3 {
          margin: 0 0 1rem 0;
          color: #333;
        }
        
        .response-content {
          color: #444;
          line-height: 1.6;
        }
        
        .response-content p {
          margin: 0 0 0.75rem 0;
        }
        
        .response-content h4 {
          margin: 1rem 0 0.5rem 0;
          color: #333;
        }
        
        .response-content li {
          margin-left: 1.5rem;
          margin-bottom: 0.25rem;
        }
      `}</style>
    </div>
  );
};

export default ResponseDisplay;
