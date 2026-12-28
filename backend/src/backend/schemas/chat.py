from pydantic import BaseModel, Field
from typing import Literal, Annotated
from backend.schemas.product import ProductCard


class ChatMessage(BaseModel):
    role: Literal["user", "bot"]
    text: str = Field(max_length=500)


class ChatRequest(BaseModel):
    messages: Annotated[list[ChatMessage], Field(min_length=1, max_length=15)]


class BotReply(BaseModel):
    """What bot will return."""
    message: str
    product_ids: list[int] = []


class ChatResponse(BaseModel):
    message: str
    products: list[ProductCard]
