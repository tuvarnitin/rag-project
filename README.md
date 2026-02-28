# AI Research Assistant (RAG-Based)

An AI-powered Research Assistant that allows users to upload documents (PDF/Text) and query them conversationally using a Retrieval-Augmented Generation (RAG) architecture.

The system combines semantic search using vector embeddings with Large Language Model (LLM) responses to provide accurate, context-aware answers.

---

## 🚀 Features

- User authentication (JWT-based)
- PDF/Text document upload
- Text chunking with overlap
- Persistent vector storage (ChromaDB)
- Semantic search using embeddings
- Re-ranking for improved relevance
- LLM-powered answer generation
- Local frontend + backend setup

---

## 🏗️ Tech Stack

### Backend
- FastAPI
- SQLAlchemy
- ChromaDB
- SentenceTransformers
- Groq LLM
- PyJWT
- Python-dotenv

### Frontend
- Vite + React  
- Runs locally at: `http://localhost:5173`

---

## 🧠 Architecture Overview

1. User uploads PDF
2. Text is extracted and chunked (with overlap)
3. Chunks are converted to embeddings
4. Stored in persistent ChromaDB collection
5. User asks question
6. Relevant chunks retrieved via semantic search
7. Re-ranking applied
8. Context passed to LLM
9. Generated answer returned to user

---

## 📦 Installation

### 1️⃣ Clone the repository
```bash
git clone <your-repo-url>
cd <your-project-folder>
cd <server>
2️⃣ Create virtual environment
python -m venv .venv

Activate:

Windows

.venv\Scripts\activate

Mac/Linux

source .venv/bin/activate
3️⃣ Install dependencies
pip install -r requirements.txt
🔐 Environment Variables

Create a .env file in the root directory:

SECRET_KEY=your_secret_key
GROQ_API_KEY=your_groq_api_key
FRONTEND_URL=http://localhost:5173

⚠️ Do not commit .env file.

▶️ Run Backend
uvicorn main:app --reload

Backend runs at:
http://127.0.0.1:8000

API docs:
http://127.0.0.1:8000/docs

💻 Run Frontend

Navigate to frontend folder:

npm install
npm run dev

Frontend runs at:

http://localhost:5173
📁 Project Structure
project/
│
├── backend/
│ ├── main.py
│ ├── requirements.txt
│ ├── .env
│ ├── chroma_db/ # Persistent vector storage
│ ├── models/
│ ├── routers/
│ ├── services/
│ └── database/
│
└── client/
├── package.json
├── vite.config.js
├── src/
└── public/
⚙️ Key Improvements Implemented

Chunk overlap for better context retention

Persistent ChromaDB storage

JWT-based secure routes

Model loading optimized to avoid reloading per request

🛠️ Future Improvements

Role-based access control

Streaming LLM responses

Deployment to cloud (Render / AWS)

Docker containerization

📌 Status

Currently running locally for development and demonstration purposes.
"# sic-rag-project" 
"# sic-rag-project" 
"# rag-project" 
