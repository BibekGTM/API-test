# Study Helper

A simple web app that uses AI to help you study. Type a topic, then get an explanation or a short quiz.

## Features
- **Explain:** a simple explanation with an example and a check question
- **Quiz me:** 5 multiple-choice questions with answers at the end

## Built with
- HTML, CSS and JavaScript
- Node.js and Express
- Google Gemini API

## Setup
You need Node.js 20.6 or newer and a Gemini API key from [Google AI Studio](https://aistudio.google.com).

1. Install the dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the project folder:
   ```
   GEMINI_API_KEY=your_key_here
   ```
3. Start the server:
   ```bash
   node --env-file=.env server.mjs
   ```
4. Open http://localhost:3000

## Project structure
```
study-app/
├── public/
│   └── index.html   # web page
├── server.mjs       # server that calls Gemini
├── package.json
└── .env             # your API key (not committed)
```

## Notes
- Never commit your `.env` file.
- The Gemini API is only available in supported regions.
- AI answers can be wrong, so check important facts.
