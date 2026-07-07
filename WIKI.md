# PyBe Wiki — Past to Future: Learning Python by Doing

## What is PyBe?
**PyBe** (Python by Evolution) is a prototype learning platform that teaches Python by tracing the *why* behind every algorithm — from the initial human need to the future of computational thinking. Every scenario is rooted in a real situation that led to a programming concept.

## Key Purpose
PyBe is built on one core idea: **algorithms exist because problems existed first.** Instead of memorizing syntax, learners:
- Encounter a real-world situation
- Reason through it in natural language
- Map their thinking to computational abstractions
- Generate the corresponding Python construct
- Reflect on *why* that construct was invented

## The PyBe Philosophy

| Concept        | The Initial Need                                  | The Future Algorithm                   |
| -------------- | ------------------------------------------------- | -------------------------------------- |
| **Variables**  | Remember one value (bag weight, pocket money)     | Named storage → data-driven programs   |
| **Conditionals** | Make a decision (rainy day, pass mark)         | if/else → adaptive AI decision trees   |
| **Loops**      | Repeat without rewriting (chores, reminders)      | for/while → processing millions of records |
| **Lists**      | Group related items (favorite colors, roll numbers) | Collections → big data pipelines     |
| **Dictionaries** | Pair keys with values (supplies, scores)       | Key-value stores → databases, APIs     |
| **Functions**  | Reuse a recipe (discount rule, quiz checker)      | Modular code → microservices, libraries |
| **Search**     | Find one item in a group (bus stop, name)         | Algorithms → Google, recommendation engines |
| **Filter**     | Keep matching items (even roll numbers, movies)   | Data filtering → analytics, ML pipelines |
| **Sets**       | Compare two groups (submitted vs. all students)   | Set theory → graph algorithms, NLP     |

## Main Features
- **Scenario Browser** — filter by difficulty (Beginner, Explorer, Builder), concept, or keyword search
- **Learning Session** — submit reasoning, see abstraction mapping, receive AI mentor output, generate Python code, and capture reflection
- **Prompt Scoring** — get feedback on how well you communicate your intent
- **Misconception Detection** — identify absolute-thinking traps early
- **Dashboard** — track concept mastery, session count, prompt maturity, and recent sessions
- **Roadmap (V0 → V3)** — platform evolution from basic learning to intelligent ecosystem

## Technology Stack
| Layer      | Technology          |
| ---------- | ------------------- |
| Frontend   | React + Vite        |
| Backend    | Node.js + Express   |
| Storage    | Local JSON files (`server/src/data/db.json`) |
| UI         | Plain CSS           |

## Setup

```bash
# Install dependencies
npm run installAll

# Configure environment
cp server/.env.example server/.env

# Seed sample data
npm run seed

# Run the app
npm run dev
```

- **Frontend:** http://localhost:5173
- **API:** http://localhost:5000/api

## How It Works
1. The frontend loads scenarios, session data, and roadmap from the backend API.
2. A learner selects a scenario, reads the context, and submits their reasoning and a prompt.
3. The backend maps the reasoning to Python abstractions, generates code, scores the prompt, and detects misconceptions.
4. Results are displayed alongside the learner's history and analytics dashboard.

## Project Structure
```
pybe/
├── client/                    # React + Vite frontend
│   └── src/
│       ├── main.jsx           # App entry (all components in one file)
│       └── styles.css         # Plain CSS styling
├── server/                    # Express API backend
│   └── src/
│       ├── data/
│       │   ├── db.json        # Seed data (scenarios, sessions)
│       │   ├── roadmap.js     # V0–V3 roadmap definition
│       │   └── store.js       # JSON file read/write helper
│       ├── routes/            # API endpoints
│       │   ├── analytics.js
│       │   ├── roadmap.js
│       │   ├── scenarios.js
│       │   └── sessions.js
│       ├── services/
│       │   └── learningEngine.js  # Core learning logic
│       ├── index.js           # Server entry
│       └── seed.js            # Data seeding script
├── package.json               # Root scripts
├── README.md
└── WIKI.md
```

## Notes
This app is intentionally minimal and prototype-focused. It is built without authentication, databases, Docker, or external AI keys. The deterministic AI behavior is implemented locally so the app can run fully offline. All learning data lives in `server/src/data/db.json` — completely local and portable.
