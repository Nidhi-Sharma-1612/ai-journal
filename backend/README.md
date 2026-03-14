# AI-Assisted Journal System

## Overview

This project implements a backend system that allows users to write journal entries after immersive nature sessions and analyze their emotional state using an LLM.

The system stores journal entries, performs emotion analysis using an LLM, and generates insights about the user's mental state over time.

This project was built as part of the **ArvyaX Full Stack Assignment**.

---

# Tech Stack

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### AI Integration

- OpenAI API

### Caching

- Redis

### Other

- Docker
- Rate Limiting (express-rate-limit)

---

# Features

### 1. Journal Entry API

Users can create journal entries after completing immersive nature sessions.

Endpoint:

POST `/api/journal`

Example Request:

```
{
  "userId": "123",
  "ambience": "forest",
  "text": "I felt calm today after listening to the rain."
}
```

---

### 2. Get Journal Entries

Fetch all journal entries for a user.

Endpoint:

GET `/api/journal/:userId`

---

### 3. Emotion Analysis using LLM

The system analyzes the emotional tone of a journal entry using an LLM.

Endpoint:

POST `/api/journal/analyze`

Example Request:

```
{
  "journalId": "journal_object_id"
}
```

Example Response:

```
{
  "emotion": "calm",
  "keywords": ["calm","listening","rain"],
  "summary": "The writer experienced a sense of calmness while listening to the rain."
}
```

---

### 4. Insights API

Provides insights about the user's emotional patterns.

Endpoint:

GET `/api/journal/insights/:userId`

Example Response:

```
{
  "totalEntries": 8,
  "topEmotion": "calm",
  "mostUsedAmbience": "forest",
  "recentKeywords": ["focus","nature","rain"]
}
```

---

# Bonus Features Implemented

### Redis Caching

LLM analysis results are cached using Redis to reduce repeated calls and improve performance.

### Rate Limiting

Rate limiting is applied on the LLM analysis endpoint to prevent excessive API usage.

### Docker Setup

The backend is containerized using Docker to simplify deployment.

---

# Project Structure

```
backend
│
├── config
│   ├── db.js
│   └── redis.js
│
├── controllers
│   └── journalController.js
│
├── models
│   └── Journal.js
│
├── routes
│   └── journalRoutes.js
│
├── services
│   └── llmService.js
│
├── utils
│   └── hash.js
│
├── server.js
├── Dockerfile
└── .env
```

---

# Running the Project

## 1. Clone Repository

```
git clone <repo-url>
cd ai-journal-system/backend
```

---

## 2. Install Dependencies

```
npm install
```

---

## 3. Setup Environment Variables

Create a `.env` file.

Example:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ai-journal
REDIS_URL=redis://localhost:6379
OPENAI_API_KEY=your_api_key
```

---

## 4. Start Server

```
npm run dev
```

Server will run at:

```
http://localhost:5000
```

---

# Running with Docker

Build the Docker image:

```
docker build -t ai-journal-backend .
```

Run the container:

```
docker run -p 5000:5000 --env-file .env ai-journal-backend
```

---

# Future Improvements

- Streaming LLM responses
- Async processing using job queues
- Improved analytics dashboards
- Authentication and user management
- Horizontal scaling with microservices
