# Thought Collection & Analysis Software Architecture

## System Overview

**Tech Stack:**
- **Backend:** Node.js + Express
- **Primary Database:** PostgreSQL (users, thoughts, metadata)
- **Graph Database:** Neo4j (connections with strength levels)
- **Queue System:** Bull + Redis (async analysis jobs)
- **NLP:** spaCy (via Python microservice), sentence-transformers for embeddings
- **Frontend:** Simple HTML/CSS/JS (upgradeable to React later)
- **Auth:** Basic email/password with JWT

## Architecture Components

### 1. Backend API Service (Node.js/Express)
**Responsibilities:**
- RESTful API endpoints for CRUD operations
- Authentication middleware (JWT)
- Coordinate between PostgreSQL and Neo4j
- Trigger analysis jobs

**Key Endpoints:**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/thoughts` - Create thought (triggers quick + queued analysis)
- `GET /api/thoughts` - List user's thoughts
- `GET /api/thoughts/:id` - Get thought with connections
- `GET /api/thoughts/:id/connections` - Get connected thoughts with strength

### 2. PostgreSQL Database Schema
```sql
users:
  - id (UUID, primary key)
  - email (unique)
  - password_hash
  - created_at

thoughts:
  - id (UUID, primary key)
  - user_id (foreign key)
  - text (text)
  - created_at
  - updated_at
  - embedding (vector/json) -- for similarity search

tags:
  - id (UUID, primary key)
  - thought_id (foreign key)
  - tag_name (string)
  - confidence (float)
```

### 3. Neo4j Graph Database Schema
```cypher
(:Thought {id: UUID, user_id: UUID})
  -[:CONNECTED_TO {
    strength: float (0.0-1.0),
    reason: string (e.g., "shared_tags", "semantic_similarity"),
    created_at: timestamp
  }]->
(:Thought)
```

### 4. NLP Analysis Service (Python Microservice)
**Responsibilities:**
- Tag extraction using spaCy (entities, keywords)
- Generate embeddings using sentence-transformers
- Calculate semantic similarity between thoughts

**Endpoints:**
- `POST /analyze` - Returns tags and embedding for a thought
- `POST /similarity` - Compares two thought embeddings

**Libraries:**
- spaCy for NER and keyword extraction
- sentence-transformers (e.g., `all-MiniLM-L6-v2`) for embeddings
- scikit-learn for cosine similarity

### 5. Analysis Queue System (Bull + Redis)
**Job Types:**

**Quick Analysis (synchronous):**
- Extract basic tags
- Generate embedding
- Store in PostgreSQL

**Deep Analysis (queued):**
- Compare with all existing user thoughts
- Calculate similarity scores
- Create/update connections in Neo4j with strength levels
- Update connection strengths based on shared tags

**Connection Strength Calculation:**
```javascript
strength = (
  semantic_similarity * 0.6 +
  shared_tags_score * 0.3 +
  context_overlap * 0.1
)
```

### 6. Frontend (Simple Web Interface)
**Pages:**
- `/login` - Authentication
- `/register` - User registration
- `/dashboard` - Main view: add thoughts, view list
- `/thought/:id` - Single thought view with connections visualization
- `/graph` - Visual graph of all thoughts and connections

**Features:**
- Form to add new thoughts
- List of thoughts with tags
- Connection strength visualization (e.g., line thickness)
- Simple graph visualization using D3.js or Cytoscape.js

## Project Structure
```
app_mente/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js (PostgreSQL connection)
│   │   │   ├── neo4j.js (Neo4j connection)
│   │   │   └── redis.js (Redis connection)
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Thought.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   └── thoughts.js
│   │   ├── services/
│   │   │   ├── thoughtService.js
│   │   │   ├── connectionService.js (Neo4j operations)
│   │   │   └── analysisService.js (NLP integration)
│   │   ├── queues/
│   │   │   └── analysisQueue.js (Bull queue setup)
│   │   ├── workers/
│   │   │   └── analysisWorker.js (Process queued jobs)
│   │   ├── middleware/
│   │   │   └── auth.js (JWT verification)
│   │   └── server.js
│   ├── package.json
│   └── .env
├── nlp-service/
│   ├── app.py (Flask API)
│   ├── analyzer.py (spaCy + embeddings)
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   ├── login.html
│   │   ├── dashboard.html
│   │   └── thought.html
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── api.js (API client)
│       ├── auth.js
│       ├── dashboard.js
│       └── graph.js (visualization)
├── docker-compose.yml (PostgreSQL, Neo4j, Redis)
└── README.md
```

## Key NPM Packages
- `express` - Web framework
- `pg` - PostgreSQL client
- `neo4j-driver` - Neo4j client
- `bull` - Queue management
- `ioredis` - Redis client
- `jsonwebtoken` - JWT auth
- `bcrypt` - Password hashing
- `axios` - HTTP client for NLP service
- `dotenv` - Environment variables

## Python Requirements
- `flask` - Microservice framework
- `spacy` - NLP processing
- `sentence-transformers` - Embeddings
- `numpy` - Numerical operations

## Deployment Considerations
- Use Docker Compose for local development (PostgreSQL, Neo4j, Redis containers)
- Backend and NLP service can run as separate containers
- Frontend served as static files from Express
- For production: Consider managed databases (AWS RDS, Neo4j Aura)

## Future Enhancements Path
- Replace simple frontend with React/Vue SPA
- Add custom ML model endpoint to NLP service
- Implement graph algorithms (community detection, centrality)
- Add real-time updates via WebSockets
- Mobile app using same API endpoints

## Implementation Todos

1. Initialize project structure with backend, nlp-service, and frontend directories
2. Create docker-compose.yml with PostgreSQL, Neo4j, and Redis services
3. Set up Node.js Express backend with database connections and basic structure
4. Implement authentication system with JWT and user registration/login
5. Create Python Flask microservice for NLP analysis with spaCy and embeddings
6. Implement thought CRUD operations with PostgreSQL storage
7. Set up Bull queue system for async analysis jobs
8. Implement Neo4j connection service for creating and querying thought relationships
9. Create analysis worker to process thoughts, calculate similarities, and create connections
10. Build simple HTML/CSS/JS frontend with login, dashboard, and thought views
11. Add graph visualization for thought connections using D3.js or Cytoscape.js

## Technology Notes

**All technologies used are free and open source:**
- Node.js + Express (MIT license)
- PostgreSQL (PostgreSQL license)
- Neo4j Community Edition (GPL v3)
- Redis (BSD license)
- Python + Flask (BSD/MIT)
- spaCy (MIT license)
- sentence-transformers (Apache 2.0)
- All NPM packages (various open source licenses)

**No proprietary software or paid licenses required.**
