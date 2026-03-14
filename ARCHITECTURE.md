# AI Journal System -- Architecture Overview

This document explains the system architecture, design decisions,
scalability considerations, and future improvements for the AI Journal
System.

---

# System Architecture

The application follows a layered architecture with clear separation of
concerns.

Frontend → API Server → Database / Cache / LLM

                    ┌─────────────┐
                    │  Frontend   │
                    │   Next.js   │
                    └──────┬──────┘
                           │
                           ▼
                    ┌─────────────┐
                    │  Express API │
                    │   Node.js    │
                    └──────┬──────┘
                           │
             ┌─────────────┼─────────────┐
             ▼             ▼             ▼
         MongoDB         Redis        OpenAI
       (journal data)   (cache)      (LLM API)

The backend is organized using a layered structure:

- **Routes** -- Define API endpoints
- **Controllers** -- Handle request/response logic
- **Services** -- Business logic (LLM interaction)
- **Models** -- Database schemas

This architecture improves maintainability and makes the system easier
to scale.

---

# Request Flow

The typical workflow of the system:

    User writes journal
          │
    Frontend sends request
          │
    POST /api/journal
          │
    Journal stored in MongoDB
          │
    User clicks Analyze
          │
    POST /api/journal/analyze
          │
    Check Redis Cache
          │
     ┌────┴─────┐
    Cache Hit   Cache Miss
       │            │
    Return       Call OpenAI LLM
    Result           │
                     ▼
            Store result in Redis
            Update MongoDB
                     │
                     ▼
            Return analysis to client

This flow ensures minimal latency and reduced LLM usage costs.

---

# Scaling to 100k Users

To support large-scale usage, several improvements can be introduced.

## Horizontal Scaling

Multiple API servers can run behind a load balancer.

    Load Balancer
         │
     ┌───┴───┐
    API Server API Server API Server

This distributes traffic and improves system reliability.

---

## Container Orchestration

Use container orchestration tools such as:

- Kubernetes
- AWS ECS
- Docker Swarm

This allows automatic scaling and easier infrastructure management.

---

## Database Scaling

MongoDB can scale using:

- Read replicas
- Sharding
- Managed services such as MongoDB Atlas

This allows the system to handle large datasets and heavy traffic.

---

## Background Processing

Currently, LLM analysis runs synchronously in the API server.

For high traffic systems, analysis can be moved to background workers
using:

- Redis queues
- BullMQ
- Message queues

This prevents API latency during heavy workloads.

---

# Reducing LLM Cost

LLM calls can be expensive. The system uses several strategies to reduce
cost.

## Redis Caching

LLM results are cached in Redis.

When the same journal text is analyzed again:

- Redis returns the cached result
- The system avoids another LLM API call

Benefits:

- Faster responses
- Reduced API costs
- Lower system load

---

## Model Selection

Lightweight models such as **gpt-4o-mini** are used instead of larger
models to reduce compute cost.

---

## Rate Limiting

Rate limiting protects the LLM endpoint from excessive requests.

Example:

    20 analysis requests per 15 minutes

This prevents abuse and unexpected API costs.

---

# Caching Strategy

Redis is used to cache journal analysis results.

Cache key generation:

    analysis:<hash_of_journal_text>

Example:

    analysis:9c72c83a21...

Workflow:

    User Request
         │
    Check Redis Cache
         │
     ┌───┴────┐
    Cache Hit  Cache Miss
         │        │
    Return      Call LLM
    Result        │
                  ▼
           Store Result in Redis

This approach improves performance and reduces repeated computation.

---

# Protecting Sensitive Journal Data

Journal entries may contain personal or sensitive information.

Security measures include:

## Encryption

Sensitive data can be encrypted before storing it in the database.

## Secure Transport

All communication should use HTTPS.

## Access Control

Users should only access their own journal entries.

## Data Isolation

User data should be scoped using user IDs.

## Secrets Management

Environment variables should be stored securely using:

- AWS Secrets Manager
- HashiCorp Vault
- Environment configuration tools

---

# Future Architecture Enhancements

Potential improvements for a production system:

- Microservice architecture
- Event-driven processing
- Queue-based LLM pipelines
- Emotion trend analytics
- Real-time dashboards
- Observability using Prometheus and Grafana

These enhancements would allow the system to scale efficiently while
maintaining performance and reliability.
