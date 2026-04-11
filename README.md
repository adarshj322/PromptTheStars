# PromptTheStars 🌌

PromptTheStars is an open-source, production-grade AI astrology web application. Powered by **Vedic Astrology (Jyotish)** and cutting-edge **Retrieval-Augmented Generation (RAG)**, it provides hyper-personalized astrological readings, Macro Birth Time Rectification (BTR), and long-term agentic memory via a daily journaling system.

## 🚀 Features

- **Master User Dashboard:** Configure your foundational planetary profile once (DOB, Time, Location).
- **Contextual Memory (RAG):** The AI remembers your daily journal entries, mapping your human emotions and events directly to astrological transits.
- **Dynamic Checklists & BTR:** The system schedules future check-ins based on its predictions. Over time, it uses this mathematical feedback loop to subtly refine your birth time accuracy.
- **Seamless Local Tool Calling:** Uses standard Model Context Protocol (MCP) to compute 100% accurate ephemeris charts on the fly.

## 🛠 Tech Stack

### Frontend (Client)
- **Angular 18** 
- **Angular Material** + Customizable Chat Component
- **Vanilla CSS** with modern aesthetics (glassmorphism, smooth micro-animations).

### Backend (Orchestration)
- **Java 17 & Spring Boot 3.4.x**
- **Spring AI** (Orchestrates LLM generation and RAG retrieval)
- **REST APIs & Model Context Protocol (MCP)**

### Database & Intelligence
- **PostgreSQL** + **pgvector** (Relational data and Vector Embeddings)
- **rishi-ai-mcp** (Python server providing specialized chart and Dasha generation)
- **LLMs:** OpenAI / Gemini / Claude (configurable natively via Spring AI)

## ⚙️ Setup Instructions

### 1. Prerequisites
Ensure you have the following installed locally:
- **Node.js** (v18+)
- **Java** (JDK 17+)
- **Maven**
- **PostgreSQL** (ensure the `pgvector` extension is enabled)
- The python astrology engine `rishi-ai-mcp` (must be installed globally in your environment, e.g., via `pip install` or `uv`)

### 2. Database Configuration
Create a PostgreSQL database named `promptthestars`. Make sure to update your database credentials (username and password) in:
`backend/src/main/resources/application.yml`

### 3. Local Deployment (Docker Compose)
The easiest way to run the entire stack locally is utilizing Docker.
Ensure your Docker Daemon is running, and from the root project directory run:

```bash
docker-compose up --build
```

Docker will automatically:
1. Spin up the **PostgreSQL database** (with `pgvector` pre-installed to map your RAG memories).
2. Build and launch the **Spring Boot API** (pre-packaging python and orchestrating `rishi-ai-mcp`).
3. Serve the **Angular Frontend** over an Nginx proxy.

The application will immediately be accessible at [http://localhost:4200](http://localhost:4200).