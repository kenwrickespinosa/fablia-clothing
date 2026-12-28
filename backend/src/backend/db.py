PRODUCTS = [
    {"id": 1, "name": "Bleach Denim Jacket", "gender": "unisex"},
    {"id": 2, "name": "Cozy Jacket", "gender": "female"},
    {"id": 3, "name": "Slimmed Dress", "gender": "female"},
    {"id": 4, "name": "Jogging Pants", "gender": "unisex"},
    {"id": 5, "name": "Fitted Polo", "gender": "female"},
    {"id": 6, "name": "Minimalist Polo", "gender": "unisex"},
    {"id": 7, "name": "Polo Shirt", "gender": "male"},
    {"id": 8, "name": "Track Pants", "gender": "unisex"},
]

VARIANTS = [
    # Product 1 - denim jacket (blue and pink)
    {"id": 1, "product_id": 1, "color": "Blue", "size": "M", "price": 500,
     "stock": 4, "image_url": "/images/bleach_wash_blue_resized.webp"},
    {"id": 2, "product_id": 1, "color": "Blue", "size": "L", "price": 600,
     "stock": 2, "image_url": "/images/bleach_wash_blue_resized.webp"},
    {"id": 3, "product_id": 1, "color": "Pink", "size": "M", "price": 500,
     "stock": 8, "image_url": "/images/bleach_wash_pink_resized.webp"},

    # Product 2 - cozy jacket women (brown and cream)
    {"id": 4, "product_id": 2, "color": "Brown", "size": "S", "price": 250,
     "stock": 12, "image_url": "/images/cozy_jacket_women_brown_resized.webp"},
    {"id": 5, "product_id": 2, "color": "Brown", "size": "M", "price": 300,
     "stock": 6, "image_url": "/images/cozy_jacket_women_brown_resized.webp"},
    {"id": 6, "product_id": 2, "color": "Cream", "size": "M", "price": 300,
     "stock": 6, "image_url": "/images/cozy_jacket_women_cream_resized.webp"},

    # Product 3 - slimmed dress (blue and yellow)
    {"id": 7, "product_id": 3, "color": "Blue", "size": "M", "price": 699,
     "stock": 3, "image_url": "/images/dress_fitted_women_blue_resized.webp"},
    {"id": 8, "product_id": 3, "color": "Blue", "size": "L", "price": 799,
     "stock": 4, "image_url": "/images/dress_fitted_women_blue_resized.webp"},
    {"id": 9, "product_id": 3, "color": "Yellow", "size": "XL", "price": 899,
     "stock": 10, "image_url": "/images/dress_fitted_women_yellow_resized.webp"},

    # Product 4 - jogging pants (black)
    {"id": 10, "product_id": 4, "color": "Black", "size": "S", "price": 399,
     "stock": 8, "image_url": "/images/jogging_pants_black_resized.webp"},
    {"id": 11, "product_id": 4, "color": "Black", "size": "M", "price": 499,
     "stock": 3, "image_url": "/images/jogging_pants_black_resized.webp"},
    {"id": 12, "product_id": 4, "color": "Black", "size": "L", "price": 599,
     "stock": 3, "image_url": "/images/jogging_pants_black_resized.webp"},
    {"id": 13, "product_id": 4, "color": "Black", "size": "XL", "price": 699,
     "stock": 9, "image_url": "/images/jogging_pants_black_resized.webp"},

    # Product 5 - fitted polo (blue)
    {"id": 14, "product_id": 5, "color": "Blue", "size": "M", "price": 599,
     "stock": 13, "image_url": "/images/polo_fitted_women_blue_resized.webp"},

    # Product 6 - minimalist polo (cream)
    {"id": 15, "product_id": 6, "color": "Cream", "size": "M", "price": 400,
     "stock": 20, "image_url": "/images/polo_minimalist_cream_resized.webp"},

    # Product 7 - polo shirt men (blue, red, and green)
    {"id": 16, "product_id": 7, "color": "Blue", "size": "M", "price": 699,
     "stock": 12, "image_url": "/images/poloshirt_men_blue_resized.webp"},
    {"id": 17, "product_id": 7, "color": "Blue", "size": "L", "price": 799,
     "stock": 11, "image_url": "/images/poloshirt_men_blue_resized.webp"},
    {"id": 18, "product_id": 7, "color": "Red", "size": "L", "price": 799,
     "stock": 8, "image_url": "/images/poloshirt_men_red_resized.webp"},
    {"id": 19, "product_id": 7, "color": "Green", "size": "M", "price": 699,
     "stock": 8, "image_url": "/images/poloshirt_men_green_resized.webp"},

    # Product 8 - track pants (black and blue)
    {"id": 20, "product_id": 8, "color": "Black", "size": "S", "price": 300,
     "stock": 6, "image_url": "/images/track_pants_black_resized.webp"},
    {"id": 21, "product_id": 8, "color": "Black", "size": "M", "price": 400,
     "stock": 2, "image_url": "/images/track_pants_black_resized.webp"},
    {"id": 22, "product_id": 8, "color": "Blue", "size": "M", "price": 400,
     "stock": 3, "image_url": "/images/track_pants_blue_resized.webp"},
]


def fetch_products() -> list[dict]:
    """Return one card per product and color, with only the sizes in stock."""
    by_product = {p["id"]: p for p in PRODUCTS}
    groups: dict[tuple[int, str], dict] = {}

    for v in VARIANTS:
        key = (v["product_id"], v["color"])
        if key not in groups:
            p = by_product[v["product_id"]]
            groups[key] = {
                "id": len(groups) + 1,          # card id, used by the bot
                "name": p["name"],
                "gender": p["gender"],
                "color": v["color"],
                "options": [],
                "image_url": v["image_url"],
            }
        if v["stock"] > 0:
            groups[key]["options"].append(
                {"size": v["size"], "price": v["price"]})

    return list(groups.values())
