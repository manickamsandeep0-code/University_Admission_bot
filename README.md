# UniGuide AI

An AI-powered college admissions assistant that simplifies application requirements and provides strategic guidance for students worldwide.

## Features

- **Interactive Chat Interface** — Conversational UI to ask questions about university admissions
- **AI-Powered Responses** — Uses Google Gemini (gemini-3-pro-preview) for intelligent, context-aware answers
- **Suggested Prompts** — Quick-start prompts for common admissions topics (deadlines, essays, requirements, etc.)
- **Markdown Rendering** — Structured, well-formatted responses with headers, lists, and emphasis
- **Session Memory** — Multi-turn chat that retains context throughout the conversation

## Tech Stack

- **React 19** with TypeScript
- **Vite** — Build tool and dev server
- **Google Generative AI SDK** (`@google/genai`) — Gemini API integration

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- A **Google Gemini API key** — obtain one from [Google AI Studio](https://aistudio.google.com/)

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd University_Admission_bot
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```
API_KEY=your_gemini_api_key_here
```

### 4. Run the development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (default Vite port).

### 5. Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
├── App.tsx                  # Main application component
├── index.tsx                # Entry point
├── index.html               # HTML template
├── constants.tsx             # System prompt & suggested prompts
├── types.ts                 # TypeScript interfaces
├── components/
│   └── MessageBubble.tsx    # Chat message component
├── services/
│   └── geminiService.ts     # Gemini API client
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies & scripts
```

## Usage

1. Open the app in your browser.
2. Use one of the **suggested prompts** or type your own question about college admissions.
3. UniGuide AI will respond with structured, actionable guidance covering deadlines, requirements, essay tips, and more.

## License

This project is private and not licensed for redistribution.
