# Fablia Clothing

### An AI-Powered Shopping Assistant

A clothing store landing page focused primarily on implementing an AI-powered Shopping Assistant.
<br />Customers can ask questions about clothing items, and the chatbot provides answers based on the store's information and available product data.

**Already have existing sample data.**

https://github.com/user-attachments/assets/9c3dd510-0599-455b-95b4-747602f40976

## Features

- AI assistant that answers only from store info and product list
- Product cards with photos, colors, sizes in stock and size-based prices
- Handles sold-out items and suggest alternatives
- Rate limiting and input limits to protect the free API quote
- Bilingual support (English and Tagalog/Filipino)

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Shadcn
- **Backend:** FastAPI, Python, Pydantic, SlowAPI
- **LLM (AI Integration):** Google Gemini API (google-genai SDK)

## Run Locally

### Backend

```bash
cd backend
uv sync
uv run fastapi dev src/backend/main.py
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Environment variables

| File | Variable | Purpose |
|---|---|---|
| `backend/.env` | `GEMINI_API_KEY` | Gemini API key |
| `backend/.env` | `GEMINI_MODEL` | Model ID |
| `frontend/.env` | `VITE_API_URL` | Backend URL |

## How it works

The frontend sends the recent messages to `POST /chat`. The backend adds the store
info and product list to a system prompt, asks Gemini for structured JSON
(message + product IDs), and returns the reply with the matching product cards.

## Notes and next steps

- Products are sample data stored in code.
- Next: connect a database, order requests, and an admin page.
