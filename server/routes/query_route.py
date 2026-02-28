from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException
from chat_config import chatbot

from depencies import get_current_user
from file_uplaod import upload_file_to_diskstorage

query_router = APIRouter()

@query_router.post('/query')
async def query_route(
    file: UploadFile = File(None),
    query: str = Form(None),
    filepath: str = Form(None),
    user_id: int = Depends(get_current_user),
):
    if not user_id:
        return {
                "success": False,
                "message": {
                    "role": "assistant",
                    "content": {
                        "message": "Unauthorized",
                        "file": ""
                    },
                    "filepath": ''
                }
            }

    # -----------------------------
    # CASE 1: Only query (no file, no filepath)
    # -----------------------------
    if query and not file and not filepath:
        return {
            "success": False,
            "message": {
                "role": "assistant",
                "content": {
                    "message": "No relevant document context available.",
                    "file": ""
                }
            }
        }

    file_path = None

    # -----------------------------
    # CASE 2: File uploaded
    # -----------------------------

    if filepath:
        file_path = filepath

    if file:
        chatbot.reset_database(user_id)
        file_path, _ = upload_file_to_diskstorage(file)

    # Process file immediately
    if file_path.endswith(".pdf"):
        chatbot.process_pdf(file_path, user_id)
    elif file_path.endswith(".txt"):
        chatbot.process_text_file(file_path, user_id)

    # If file only (no query)
    if not query:
        return {
            "success": True,
            "message": {
                "role": "assistant",
                "content": {
                    "message": "Document uploaded successfully. How can I help you from this document?",
                    "file": ""
                },
                "filepath": file_path
            }
        }

    # If file + query
    generated_answer = chatbot.query(query, user_id)
    return {
        "success": True,
        "message": {
            "role": "assistant",
            "content": {
                "message": generated_answer.get("answer", "No response generated."),
                "file": ""
            },
            "filepath": file_path
        }
    }

    # -----------------------------
    # CASE 3: Query + filepath (reuse existing context)
    # -----------------------------
    if query and filepath:
        generated_answer = chatbot.query(query, user_id)
        return {
            "success": True,
            "message": {
                "role": "assistant",
                "content": {
                    "message": generated_answer.get("answer", "No response generated."),
                    "file": ""
                },
                "filepath": filepath
            }
        }

    # -----------------------------
    # Fallback
    # -----------------------------
    return {
        "success": False,
        "message": {
            "role": "assistant",
            "content": {
                "message": "Invalid request.",
                "file": ""
            }
        }
    }
