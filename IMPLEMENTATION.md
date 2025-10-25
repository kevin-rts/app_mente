# Thought Collection & Analysis Software - Simplified Plan

## Development Phases

### Phase 1: Basic Thought Collection (MVP)
**Goal:** Users can register, login, and save thoughts

**What to build:**
- Simple HTML/CSS/JS frontend (login, register, dashboard pages)
- Node.js + Express backend with REST API
- PostgreSQL database (users and thoughts tables only)
- Basic JWT authentication

**What works:** Add and view thoughts (no analysis yet)

---

### Phase 2: NLP Tag Extraction & Embeddings
**Goal:** Automatically extract tags and generate embeddings for each thought

**What to add:**
- Python Flask NLP microservice
- spaCy for tag extraction
- sentence-transformers for embeddings
- Add tags table to PostgreSQL
- Store embeddings in thoughts table

**What works:** Thoughts get automatic tags when saved, embeddings stored for later use

---

### Phase 3: Semantic Analysis & Connections
**Goal:** Find related thoughts and visualize connections

**What to add:**
- Neo4j graph database
- Calculate semantic similarity between thoughts using embeddings
- Create connections with strength levels in Neo4j
- Simple graph visualization on frontend

**What works:** See how thoughts connect to each other with visual graph

---

## Simplified Architecture

```
┌─────────────────┐
│  HTML/CSS/JS    │  Simple Frontend
│   Frontend      │  (Phase 1)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Node.js +     │  Backend API
│    Express      │  (Phase 1)
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌────────┐  ┌──────────┐
│PostgreSQL│ │  Python  │  NLP Service
│          │ │  Flask   │  (Phase 2)
│ - users  │ └──────────┘
│ - thoughts│
│ - tags   │  ┌──────────┐
└──────────┘  │  Neo4j   │  Graph DB
              │          │  (Phase 3)
              └──────────┘
```

## Database Schemas

### PostgreSQL (Phase 1)
```sql
-- Phase 1: Basic tables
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

-- Phase 2: Add tags and embeddings
tags:
  - id (UUID, primary key)
  - thought_id (foreign key)
  - tag_name (string)
  - confidence (float)

-- Phase 2: Add to thoughts table
ALTER TABLE thoughts ADD COLUMN embedding JSON;
```

### Neo4j (Phase 3)
```cypher
(:Thought {id: UUID, user_id: UUID})
  -[:CONNECTED_TO {
    strength: float (0.0-1.0),
    created_at: timestamp
  }]->
(:Thought)
```

## Project Structure

```
app_mente/
├── backend/                    # Phase 1
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js    # PostgreSQL only (Phase 1)
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Thought.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   └── thoughts.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   └── server.js
│   ├── package.json
│   └── .env
│
├── frontend/                   # Phase 1
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── styles.css
│   └── app.js
│
├── nlp-service/               # Phase 2
│   ├── app.py
│   ├── analyzer.py
│   ├── requirements.txt
│   └── .env
│
└── docker-compose.yml         # Start with PostgreSQL only
```

## Implementation Steps

### Phase 1: Basic Thought Collection
1. Set up project structure (backend + frontend folders)
2. Create docker-compose.yml with PostgreSQL
3. Build Express backend with auth routes
4. Create PostgreSQL tables (users, thoughts)
5. Build simple HTML pages (login, register, dashboard)
6. Connect frontend to backend API
7. Test: Register, login, add thoughts, view thoughts

### Phase 2: NLP Analysis
8. Create Python Flask NLP service
9. Install spaCy and sentence-transformers
10. Add /analyze endpoint (returns tags + embedding)
11. Update backend to call NLP service when thought is saved
12. Add tags table to PostgreSQL
13. Store tags and embeddings in database
14. Update frontend to display tags

### Phase 3: Connections & Graph
15. Add Neo4j to docker-compose.yml
16. Create connection service in backend
17. Build similarity calculator (compare embeddings)
18. Create connections in Neo4j when thoughts are similar
19. Add graph visualization to frontend (D3.js or Cytoscape.js)
20. Add API endpoint to get thought connections
21. Display connected thoughts on dashboard

## Key Dependencies

**Phase 1:**
- express, pg, jsonwebtoken, bcrypt, dotenv, cors

**Phase 2:**
- axios (backend to call NLP service)
- flask, spacy, sentence-transformers, numpy (Python)

**Phase 3:**
- neo4j-driver (backend)
- d3.js or cytoscape.js (frontend visualization)

## Starting Point

**Phase 1 is the MVP.** Once Phase 1 works, you have a functional app. Phases 2 and 3 add intelligence without breaking what already works.

Each phase is independent and can be tested separately.

## Implementation Todos

### Phase 1: Basic Thought Collection (MVP)
- [ ] Set up project structure with backend and frontend folders
- [ ] Create docker-compose.yml with PostgreSQL
- [ ] Build Express backend with auth and thoughts API
- [ ] Create simple HTML/CSS/JS frontend pages
- [ ] Test complete flow (register, login, add/view thoughts)

### Phase 2: NLP Analysis
- [ ] Create Python Flask NLP service with spaCy and embeddings
- [ ] Integrate NLP service with backend to extract tags and embeddings
- [ ] Update frontend to display tags for each thought

### Phase 3: Connections & Graph
- [ ] Add Neo4j to docker-compose and create connection service
- [ ] Build similarity calculator and create connections in Neo4j
- [ ] Add graph visualization to frontend to display connections
