# OneVarsity AI Student Assistant

A MERN stack web application that uses Google Gemini AI to help students with various learning tasks including explaining concepts, generating MCQs, summarizing text, and improving writing quality.

## 📋 Project Overview

OneVarsity AI Student Assistant is an educational AI tool designed to help students learn more effectively. It leverages Google's Gemini API to provide intelligent responses in four different modes:

- **Explain Mode**: Get clear explanations of technical concepts
- **MCQ Mode**: Generate multiple-choice questions for practice
- **Summarize Mode**: Condense lengthy text into key points
- **Improve Mode**: Enhance writing quality with professional suggestions

## 🛠 Tech Stack

### Frontend
- **React** - UI library for building the interface
- **Vite** - Build tool for faster development
- **Axios** - HTTP client for API calls
- **CSS** - Custom styling with responsive design

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **Google Gemini API** - AI language model (gemini-1.5-flash)

### Development Tools
- **dotenv** - Environment variable management
- **cors** - Cross-origin resource sharing
- **express-validator** - Input validation

## 📁 Folder Structure

```
onevarsity-mern-ai-student-assistant/
├── client/                      # Frontend React application
│   ├── src/
│   │   ├── components/
│   │   │   ├── InputForm.jsx       # User input form with mode selection
│   │   │   ├── ResponseDisplay.jsx # AI response display component
│   │   │   └── LoadingSpinner.jsx  # Loading indicator
│   │   ├── services/
│   │   │   └── api.js              # API client for backend calls
│   │   ├── App.jsx                 # Main application component
│   │   ├── main.jsx               # React entry point
│   │   └── index.css              # Global styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                      # Backend Express application
│   ├── routes/
│   │   └── ai.routes.js          # AI endpoint routes
│   ├── controllers/
│   │   └── ai.controller.js      # Request handling logic
│   ├── services/
│   │   └── ai.service.js         # AI logic & Gemini API integration
│   ├── app.js                    # Express app configuration
│   ├── server.js                 # Server entry point
│   ├── package.json
│   └── .env.example              # Environment variables template
│
├── .gitignore
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Google Gemini API key

### Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   ```

4. Add your Google Gemini API key to `.env`:
   ```
   AI_API_KEY=your_api_key_here
   ```

   Get your API key from: [Google AI Studio](https://aistudio.google.com/app/apikey)

5. Start the server:
   ```bash
   npm start
   ```

   Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Configure API URL in `.env`:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   Frontend will run on `http://localhost:5173`

## 🔧 Environment Variables

### Server (.env)

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port number (default: 5000) | No |
| `NODE_ENV` | Environment (development/production) | No |
| `AI_API_KEY` | Google Gemini API key | **Yes** |

### Client (.env)

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_API_URL` | Backend API base URL | No |

## � API Endpoint Documentation

### POST /api/ai/generate

Generate AI response based on user input and selected mode.

**Request:**
```json
{
  "prompt": "What is JavaScript?",
  "mode": "explain"
}
```

**Parameters:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `prompt` | string | Yes | User input text (min 2 characters) |
| `mode` | string | Yes | Mode: `explain`, `mcq`, `summarize`, `improve` |

**Success Response (200):**
```json
{
  "success": true,
  "data": "JavaScript is a high-level, interpreted programming language...",
  "mode": "explain"
}
```

**Error Response (400/500):**
```json
{
  "success": false,
  "message": "Error message here"
}
```

### GET /api/health

Health check endpoint to verify server is running.

**Response:**
```json
{
  "status": "ok",
  "message": "Server is running"
}
```

## 🤖 AI Integration

### Model Used
- **Google Gemini 1.5 Flash**
- Fast and efficient for educational content generation
- Free tier available through Google AI Studio

### Integration Flow

1. User submits input through frontend form
2. Frontend sends request to backend API
3. Backend validates input using express-validator
4. Controller delegates to AI service
5. AI service builds structured prompt based on mode
6. Gemini API generates response
7. Service parses and formats response
8. Controller returns JSON to frontend

### Why Service Layer?

The AI logic is encapsulated in `ai.service.js` to:
- Keep route handlers clean and focused
- Enable easy testing of AI logic
- Allow for easy model swapping in the future
- Maintain separation of concerns

## 📝 Prompt Engineering

This project implements structured prompts for each mode to ensure consistent, high-quality responses.

### Prompt Structure

Each prompt includes:

1. **System Role** - Defines AI's purpose
2. **Task Instructions** - What to do with user input
3. **Format Rules** - How to structure the output
4. **Constraints** - Word limits, style requirements
5. **Guardrails** - Protection against hallucination

### Mode-Specific Prompts

#### Explain Mode
- Role: University instructor
- Simple language, under 150 words
- Includes practical examples
- States uncertainty when applicable

#### Summarize Mode
- Bullet point format
- Maximum 120 words
- Focus on key ideas only

#### Improve Writing Mode
- Professional tone
- Maintains original meaning
- Minimal necessary changes

#### MCQ Mode
- Strict JSON output format
- Exactly 3 questions
- 4 options per question
- Clear correct answer
- Empty array if uncertain

### Guardrails Against Hallucination

All prompts include:
```
If the information is uncertain or not factual, clearly state uncertainty.
Do not make up information.
```

This ensures the AI:
- Only provides confident information
- Acknowledges knowledge limits
- Avoids generating false facts

## ⚠️ Error Handling

### Backend Error Handling

1. **Input Validation**
   - Required field checking
   - Mode validation
   - Length constraints
   - Returns 400 for validation errors

2. **API Error Handling**
   - API key validation
   - Quota management
   - Rate limit handling
   - Network error handling
   - Returns 500 for server errors

3. **Error Middleware**
   - Centralized error catching
   - Clean error responses
   - Stack traces in development only

### Frontend Error Handling

1. **Request Errors**
   - Network failure detection
   - Server error display
   - User-friendly error messages

2. **State Management**
   - Loading states
   - Error states
   - Empty states

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND                              │
│  ┌──────────┐    ┌──────────┐    ┌──────────────────────┐   │
│  │InputForm │───▶│  App.jsx │◀───│ResponseDisplay      │   │
│  └──────────┘    └────┬─────┘    └──────────────────────┘   │
│                       │                                      │
│                       ▼                                      │
│               ┌───────────────┐                              │
│               │  api.js      │                              │
│               │  (Axios)     │                              │
│               └──────┬──────┘                              │
└──────────────────────┼──────────────────────────────────────┘
                       │ HTTP Request
┌──────────────────────┼──────────────────────────────────────┐
│                      ▼           BACKEND                    │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              app.js (Express Setup)                 │    │
│  └─────────────────────┬───────────────────────────────┘    │
│                        │                                      │
│                        ▼                                      │
│  ┌─────────────────────────────────────────────────────┐    │
│  │          routes/ai.routes.js (Validation)            │    │
│  └─────────────────────┬───────────────────────────────┘    │
│                        │                                      │
│                        ▼                                      │
│  ┌─────────────────────────────────────────────────────┐    │
│  │      controllers/ai.controller.js (Handler)         │    │
│  └─────────────────────┬───────────────────────────────┘    │
│                        │                                      │
│                        ▼                                      │
│  ┌─────────────────────────────────────────────────────┐    │
│  │    services/ai.service.js (Prompt + Gemini API)     │    │
│  └─────────────────────┬───────────────────────────────┘    │
│                        │                                      │
│                        ▼                                      │
│  ┌─────────────────────────────────────────────────────┐    │
│  │            Google Gemini API (gemini-1.5-flash)    │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

## 📄 License

MIT License

## 👤 Author

OneVarsity AI Student Assistant - MERN Stack Internship Project
