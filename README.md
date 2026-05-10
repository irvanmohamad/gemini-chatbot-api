# Gemini Chatbot API

This project is a simple web-based chatbot built with ExpressJS and Vanilla JavaScript, integrated with Google Gemini AI (using the `@google/genai` SDK). It supports multi-turn conversations and is configured to respond in Indonesian.

## Prerequisites

- Node.js v18+
- A Google Cloud account with Gemini API access
- A Gemini API Key

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the root directory and add your API key:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```

## Running the Server

```bash
node index.js
```

The application will be running at `http://localhost:3000`. You can access the chatbot interface directly through your browser.

## API Endpoints

### 1. Chat
- **URL:** `/api/chat`
- **Method:** `POST`
- **Body (JSON):**
  ```json
  {
    "conversation": [
      { "role": "user", "text": "Apa itu Gemini AI?" }
    ]
  }
  ```
- **Description:** Sends a conversation history to Gemini and returns a response. The model used is `gemini-1.5-flash` with a system instruction to answer in Indonesian.

## Project Structure

- `index.js`: Backend server logic and Gemini API integration.
- `public/`: Frontend assets.
    - `index.html`: Chatbot UI structure.
    - `style.css`: Chatbot UI styling.
    - `script.js`: Frontend logic and communication with the backend.
- `.env`: Environment variables (API Key).
- `package.json`: Project metadata and dependencies.
- `.gitignore`: Files to be excluded from Git.
