from typing import Literal
from pydantic import BaseModel

Gender = Literal["male", "female", "unisex"]
Size = Literal["S", "M", "L", "XL"]


class Product(BaseModel):          # table: products
    id: int
    name: str
    gender: Gender


class Variant(BaseModel):          # table: variants
    id: int
    product_id: int
    price: float
    size: Size
    color: str
    stock: int
    image_url: str | None = None


class SizeOption(BaseModel):
    size: Size
    price: float


class ProductCard(BaseModel):      # what the API returns
    id: int
    name: str
    gender: Gender
    color: str
    options: list[SizeOption]
    image_url: str | None = None