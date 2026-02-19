# Minimal Gemini CLI

A lightweight Node.js CLI for interacting with Gemini models using streaming responses and persistent chat history.

## Features

- Streaming model responses
- Token usage tracking
- Persistent chat history (stored locally)
- Atomic file writes for safe persistence
- Command system (help, history, clear, exit)

## Tech Stack

- Node.js
- @google/genai
- readline/promises
- dotenv

## Setup

1. Clone the repository

2. Install dependencies

   npm install

3. Create .env file

   cp .env.example .env

4. Add your Gemini API key

   GEMINI_API_KEY=your_api_key_here

5. Run

   node src/index.js

## Example

you: explain event loop

model: The Node.js event loop handles asynchronous operations by...

Tokens used: 134

## Available Commands

- help     → Show available commands
- history  → Show previous messages
- clear    → Reset chat history
- exit     → Quit the CLI

## Why I Built This

I built this project to better understand streaming LLM responses, conversational state management, and token usage tracking when integrating AI models into backend systems.
