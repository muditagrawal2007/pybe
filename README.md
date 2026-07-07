# PyBe — Past to Future: Learning Python by Doing

**PyBe** (Python by Evolution) is a scenario-driven learning platform that teaches Python by tracing the *why* behind every algorithm — from the first human need to the future of computational thinking.

📚 View the project wiki: [WIKI.md](WIKI.md)

---

## Why PyBe?

Every algorithm exists because someone, somewhere, had a real problem to solve:

- **Variables** came from needing to *remember* one value (bag weight, a name, pocket money).
- **Conditionals** came from needing to *decide* (rainy day choice, pass mark check, temperature message).
- **Loops** came from needing to *repeat* without rewriting (water bottle reminders, chore checklists).
- **Lists & Dictionaries** came from needing to *group* related things (favorite colors, classroom supplies).
- **Functions** came from needing to *reuse* a recipe (discount rules, quiz checkers, step counters).
- **Search, Filter, Modulo, Sets** — each emerged from a concrete human situation.

PyBe doesn't just teach syntax. It walks you through the **journey of discovery**: you reason through a situation, map your thinking to abstractions, generate the Python construct, and reflect on why that construct exists.

> *From the initial spark to the future algorithm — understand why it came to be.*

---

## Features

- **Scenario Browser** — filter by difficulty (Beginner → Explorer → Builder), concept, or keyword
- **Interactive Learning Session** — submit your reasoning, see abstraction mapping, get AI mentor feedback, generate Python code, and capture reflection
- **Prompt Maturity Scoring** — learn how to ask better questions
- **Misconception Detection** — catch absolute-thinking traps early
- **Dashboard** — track progress, concept mastery, session history, and prompt maturity
- **Roadmap (V0 → V3)** — see the planned evolution of the platform itself

## Tech Stack

| Layer      | Technology          |
| ---------- | ------------------- |
| Frontend   | React + Vite        |
| Backend    | Express + Node.js   |
| Storage    | JSON files (local)  |
| Styling    | Plain CSS           |
| Auth       | None (prototype)    |

## Prerequisites

- Node.js 18+

## Setup

```bash
# 1. Install dependencies (server + client)
npm run installAll

# 2. Configure environment
cp server/.env.example server/.env

# 3. Seed sample learning data
npm run seed

# 4. Start development
npm run dev
```

- **Frontend:** http://localhost:5173
- **API:** http://localhost:5000/api

## Notes

The AI behavior in this prototype is **deterministic and local**. The abstraction mapper, prompt evaluator, and Python construct generator use rule-based logic so you can run everything without external AI keys. Later phases can replace those services with OpenAI, RAG, or TinyLLM components.

Learning data lives in `server/src/data/db.json` — entirely local, no MongoDB, Docker, Atlas, or external database required.
