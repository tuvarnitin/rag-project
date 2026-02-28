from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session

from chat_config import chatbot
from depencies import get_current_user

reset_router = APIRouter()

@reset_router.post("/reset")
def reset_database(user_id: int = Depends(get_current_user)):
    if not user_id:
        raise HTTPException(status_code=401, detail="Unauthorized")

    chatbot.reset_database(user_id)
    return {"success": True}