from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session

from models import User
from auth import verify_password,create_token
from database import get_db
from schema.user_input import LoginRequest

login_router = APIRouter()

@login_router.post("/login")
def login_user(req: LoginRequest, db: Session = Depends(get_db)):

    user = db.query(User).filter(User.email == req.email).first()

    if not user or not verify_password(req.password, user.password):
        return {"success": False, "message": "Invalid email or password"}

    token = create_token(user.id)

    return {
        "success": True,
        "message": "Login successful",
        "token": token,
        "username": user.username,
        "user_id": user.id,
        "email": user.email
    }
