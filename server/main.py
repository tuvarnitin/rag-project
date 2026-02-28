from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv
from database import Base, engine

from routes.login_route import login_router
from routes.query_route import query_router
from routes.register_route import register_router
from routes.reset_route import reset_router


# ------------------ CONFIG ------------------
load_dotenv()
FRONTEND_URL = os.getenv("FRONTEND_URL")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)


# ------------------ QUERY ROUTE ------------------
app.include_router(query_router)
# ------------------ STARTUP ------------------

# ------------------ REGISTER ------------------
app.include_router(register_router)

# ------------------ LOGIN ------------------
app.include_router(login_router)

# ------------------ RESET ------------------
app.include_router(reset_router)
# ------------------ MAIN ------------------

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=3000, reload=True)