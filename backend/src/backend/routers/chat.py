from fastapi import APIRouter, HTTPException, Request

from backend.schemas import ChatResponse, ChatRequest, ProductCard
from backend.db import fetch_products
from backend.services.assistant import get_reply

import traceback

from backend.limiter import limiter

router = APIRouter()


@router.post("/chat/", response_model=ChatResponse)
@limiter.limit("8/5minutes")
def create_chat(req: ChatRequest, request: Request):
    if req.messages[-1].role != "user":
        raise HTTPException(400, "Last message must be from the user.")

    products = fetch_products()
    try:
        reply = get_reply(req.messages, products)
    except Exception as exc:
        # print("Gemini error:", repr(exc))
        traceback.print_exc()
        raise HTTPException(
            502, "The assistant is unavailable. Please try again.")

    by_id = {p["id"]: p for p in products}
    cards = [
        ProductCard.model_validate(by_id[i])
        for i in reply.product_ids
        if i in by_id
    ][:4]
    return ChatResponse(message=reply.message, products=cards)  # type: ignore
