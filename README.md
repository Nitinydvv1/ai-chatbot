
# Gemini AI Chat Pro

A high-performance, professional AI chatbot built with React, TypeScript, and Tailwind CSS. Powered by Google's latest Gemini 3 Flash model.

## Features
- **ChatGPT-Style UI**: Modern, clean, and responsive interface.
- **Persistent Context**: Full conversation history support via the Gemini SDK.
- **Markdown Friendly**: Supports structured text responses.
- **Robust Error Handling**: Graceful recovery from API failures.
- **Interactive UX**: Typing indicators, auto-scroll, and smooth animations.

## Setup Instructions
1. **API Key**: Ensure you have a valid Gemini API key.
2. **Environment Variable**: This app uses `process.env.API_KEY` to authenticate requests.
3. **Install Dependencies**:
   ```bash
   npm install @google/genai uuid
   npm install -D @types/uuid
   ```
4. **Run Application**:
   ```bash
   npm run dev
   ```

## Security Warning
Your API key is injected via `process.env.API_KEY`. Never commit this key to public repositories. In production, consider a backend proxy to protect your credentials.

## UI Components
- `Chatbot.tsx`: The heart of the application, managing state and logic.
- `Message.tsx`: Presentation component for chat bubbles.
- `TypingIndicator.tsx`: Animated "AI is thinking" state.
- `geminiService.ts`: Specialized service for interacting with the `@google/genai` SDK.
