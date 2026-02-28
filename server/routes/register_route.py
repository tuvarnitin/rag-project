from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session

from models import User
from schema.user_input import RegisterRequest
from auth import create_token,hash_password
from database import get_db


register_router = APIRouter()

@register_router.post("/register")
def register_user(req: RegisterRequest, db: Session = Depends(get_db)):

    existing_user = db.query(User).filter(User.email == req.email).first()
    if existing_user:
        return {"success": False, "message": "User already exists."}

    if len(req.password.encode("utf-8")) > 72:
        return {"success": False, "message": "Password too long."}

    try:
        hashed_password = hash_password(req.password)
        username = req.email.split("@")[0]

        new_user = User(
            email=req.email,
            password=hashed_password,
            username=username
        )

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        token = create_token(new_user.id)

        return {
            "success": True,
            "message": "User registered successfully",
            "user_id": new_user.id,
            "token": token,
            "email": new_user.email,
            "username": new_user.username
        }

    except Exception:
        db.rollback()
        raise HTTPException(status_code=500, detail="Registration failed")


