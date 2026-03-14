# AI Journal System

An AI-powered journaling application that allows users to write daily
journal entries and automatically analyze emotional insights using a
Large Language Model (LLM).

The system stores journal entries, performs emotion analysis using an
LLM, caches analysis results using Redis, and displays insights about
the user's emotional patterns.

---

# Features

## Backend Features

### Journal Management

- Create journal entries
- Fetch journal entries by user
- Store journal text and environment (ambience)
- Timestamp for each entry

### AI Emotion Analysis

- Analyze journal entries using OpenAI LLM
- Extract:
  - Emotion
  - Keywords
  - Summary

### Insights Generation

Aggregate insights from all journal entries: - Total journal entries -
Most common emotion - Most used ambience - Recent keywords

### Redis Caching

- Cache analysis results using Redis
- Prevent repeated LLM calls for identical journal text
- Reduce latency and API cost

### Rate Limiting

Rate limiting applied to the AI analysis endpoint to prevent abuse.

Example: 20 requests per 15 minutes

### Error Handling

Centralized backend error handling middleware.

### Input Validation

Schema-based validation for incoming requests.

### Docker Support

Backend service can be run inside Docker.

---

# Frontend Features

### Journal Writing Interface

- Write journal entries
- Select environment/ambience
- Custom ambience input option

### Journal Timeline

- Timeline-style journal display
- Timestamp for each entry
- Scrollable journal list

### AI Analysis

Users can analyze a journal entry to get: - Emotion detection -
AI-generated summary

### Insights Panel

Displays aggregated insights: - Total entries - Top emotion - Most used
ambience - Keywords

### UI/UX Improvements

- Timeline-style journal entries
- Loading states
- Disabled buttons during API calls
- Responsive layout
- Sticky insights panel on large screens

### Component-Based Architecture

Reusable components:

- JournalForm
- JournalList
- JournalCard
- InsightsPanel
- EmotionBadge

---

# Tech Stack

## Backend

- Node.js
- Express.js
- MongoDB
- Redis
- OpenAI API
- Docker

## Frontend

- Next.js
- React
- Tailwind CSS

---

# Project Structure

ai-journal-system │ ├── backend │ ├── config │ ├── controllers │ ├──
models │ ├── routes │ ├── services │ ├── utils │ ├── middleware │ ├──
server.js │ └── Dockerfile │ └── frontend ├── components ├── hooks ├──
services └── app

---

# API Endpoints

## Create Journal

POST /api/journal

Example:

{ "userId": "123", "text": "Today felt overwhelming at work...",
"ambience": "home" }

---

## Get Journals

GET /api/journal/:userId

---

## Analyze Journal

POST /api/journal/analyze

{ "journalId": "journal_id_here" }

---

## Get Insights

GET /api/journal/insights/:userId

Example Response:

{ "totalEntries": 5, "topEmotion": "calm", "mostUsedAmbience": "home",
"recentKeywords": \["work","park","meeting"\] }

---

# Backend Setup

## 1 Install Dependencies

cd backend npm install

## 2 Environment Variables

Create .env file

PORT=5001 MONGO_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key REDIS_URL=redis://localhost:6379

## 3 Run Backend

npm run dev

Backend runs on: http://localhost:5001

---

# Redis Setup

Run Redis using Docker:

docker run -p 6379:6379 redis

---

# Frontend Setup

cd frontend npm install npm run dev

Frontend runs on: http://localhost:3000

---

# Docker Setup (Backend)

Build Image:

docker build -t ai-journal-backend .

Run Container:

docker run -p 5001:5001 ai-journal-backend

---

# Bonus Features Implemented

- Redis caching for AI analysis
- Rate limiting for LLM endpoint
- Dockerized backend
- Modular component-based frontend
- Timeline UI for journal entries
- Responsive layout
