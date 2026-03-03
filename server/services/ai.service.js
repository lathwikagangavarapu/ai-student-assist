/**
 * AI Service - Handles all AI-related logic
 * Contains prompt engineering, Gemini API integration, and response formatting
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');

class AIService {
  constructor() {
    // Use AI_API_KEY as per assignment requirements
    const apiKey = process.env.AI_API_KEY;
    
    if (!apiKey) {
      throw new Error('AI_API_KEY is not configured in environment variables');
    }
    
    this.genAI = new GoogleGenerativeAI(apiKey);
    // Use gemini-1.5-flash as specified in assignment
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
  }

  /**
   * Build structured prompt based on selected mode
   * This is the CORE prompt engineering logic
   * @param {string} userInput - Raw user input
   * @param {string} mode - Selected mode
   * @returns {string} Structured prompt
   */
  buildPrompt(userInput, mode) {
    // Base system prompt
    const systemPrompt = `You are an AI educational assistant. Follow the instructions carefully.`;
    
    // Hallucination guardrail (added to ALL prompts)
    const guardrail = `\n\nIMPORTANT: If the information is uncertain or not factual, clearly state uncertainty. Do not make up information.`;
    
    let modePrompt = '';
    
    switch (mode) {
      case 'explain':
        // Explain Mode: Role as university instructor
        modePrompt = `TASK: Explain a technical concept to students.
ROLE: You are an experienced university instructor.
RULES:
- Use simple, clear language
- Keep response under 150 words
- If unsure about any part, say "I am not certain about this topic."
- Include practical examples when helpful

CONTENT TO EXPLAIN: ${userInput}

Provide a clear, educational explanation.`;
        break;
        
      case 'summarize':
        // Summarize Mode: Concise bullet points
        modePrompt = `TASK: Summarize the given text.
RULES:
- Use bullet points for key ideas
- Maximum 120 words
- Focus on main points only
- Keep it concise and clear

TEXT TO SUMMARIZE: ${userInput}

Provide a concise summary.`;
        break;
        
      case 'improve':
        // Improve Writing Mode: Professional tone
        modePrompt = `TASK: Improve the writing quality of the given text.
RULES:
- Improve clarity and readability
- Maintain the original meaning
- Use professional tone
- Make minimal changes necessary

TEXT TO IMPROVE: ${userInput}

Provide the improved version.`;
        break;
        
      case 'mcq':
        // Generate MCQ Mode: Strict JSON format
        modePrompt = `TASK: Generate exactly 3 multiple-choice questions.
RULES:
- Output MUST be valid JSON only
- Do NOT include any extra text outside the JSON
- Use this exact JSON structure:
{
  "questions": [
    {
      "question": "Question text here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": "Correct option text"
    }
  ]
}
- Generate exactly 3 questions
- If uncertain about the topic, respond with empty questions array: {"questions": []}
- Ensure all options are plausible

TOPIC FOR MCQs: ${userInput}

Generate the JSON now. Start with { and end with }. No introductory text.`;
        break;
        
      default:
        modePrompt = `TASK: Help with the following content: ${userInput}`;
    }
    
    return systemPrompt + modePrompt + guardrail;
  }

  /**
   * Generate AI response based on mode
   * @param {string} userInput - User's input text
   * @param {string} mode - Selected mode
   * @returns {Promise<object>} AI response
   */
  async generate(userInput, mode) {
    try {
      // Build structured prompt (NOT raw user input)
      const structuredPrompt = this.buildPrompt(userInput, mode);
      
      // Call Gemini API
      const result = await this.model.generateContent(structuredPrompt);
      const response = result.response;
      const text = response.text();

      // For MCQ mode, parse JSON response
      if (mode === 'mcq') {
        try {
          // Try to find and parse JSON in the response
          const jsonMatch = text.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            return {
              success: true,
              data: parsed,
              mode: mode,
              rawResponse: text
            };
          }
          // If no JSON found, return empty questions
          return {
            success: true,
            data: { questions: [] },
            mode: mode,
            rawResponse: text
          };
        } catch (parseError) {
          // If JSON parsing fails, return empty questions
          console.error('MCQ JSON parsing failed:', parseError.message);
          return {
            success: true,
            data: { questions: [] },
            mode: mode,
            rawResponse: text
          };
        }
      }

      // For other modes, return text response
      return {
        success: true,
        data: text,
        mode: mode
      };

    } catch (error) {
      console.error('AI Service Error:', error.message);
      
      // Handle specific errors
      if (error.message.includes('API key') || error.message.includes('API_KEY')) {
        throw new Error('Invalid or missing API key. Please check your AI_API_KEY in .env file.');
      }
      
      if (error.message.includes('quota') || error.message.includes('429')) {
        throw new Error('API quota exceeded. Please try again later.');
      }
      
      if (error.message.includes('rate limit')) {
        throw new Error('Rate limit exceeded. Please wait a moment and try again.');
      }
      
      throw new Error('Failed to generate response. Please try again.');
    }
  }
}

module.exports = new AIService();
