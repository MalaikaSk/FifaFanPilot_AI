from fastapi import APIRouter

from app.schemas.chat import ChatRequest
from app.services.groq_service import GroqService

router = APIRouter(tags=["Chat"])


@router.post("/chat")
def chat(request: ChatRequest):

    answer = GroqService.ask(
        request.message,
        request.user
    )

    return {
        "response": answer
    }