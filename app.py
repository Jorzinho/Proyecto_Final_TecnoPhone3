import os
import json
import uuid
import secrets
import threading
from pathlib import Path
from functools import wraps
from flask import Flask, request, jsonify, send_from_directory, abort

try:
    from flask_cors import CORS
except Exception:
    CORS = None

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
DATA_DIR.mkdir(exist_ok=True)
PRODUCTS_FILE = DATA_DIR / "productos_iniciales.json"
ORDERS_FILE = DATA_DIR / "pedidos.json"

ADMIN_EMAIL = os.getenv("ADMIN_EMAIL", "jorzinho@gmail.com").strip().lower()
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "131313")
ADMIN_TOKEN = os.getenv("ADMIN_TOKEN") or secrets.token_urlsafe(32)

ALLOWED_EXTENSIONS = {
    ".html", ".css", ".js", ".json",
    ".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg",
    ".ico", ".woff", ".woff2", ".ttf", ".map"
}

app = Flask(__name__, static_folder=None)
if CORS:
    CORS(app)

file_lock = threading.Lock()


def read_json(path: Path, default):
    if not path.exists():
        return default
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return default


def write_json(path: Path, data):
    path.parent.mkdir(exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(path)


def get_products():
    products = read_json(PRODUCTS_FILE, [])
    return products if isinstance(products, list) else []


def save_products(products):
    write_json(PRODUCTS_FILE, products)


def get_product(products, product_id):
    product_id = str(product_id)
    return next((p for p in products if str(p.get("id")) == product_id), None)


def clean_product(data, product_id=None):
    nombre = str(data.get("nombre", "")).strip()
    marca = str(data.get("marca", "")).strip()
    imagen = str(data.get("imagen", "")).strip()
    descripcion = str(data.get("descripcion", "")).strip()
    estado = str(data.get("estado", "Activo")).strip() or "Activo"

    if not nombre:
        raise ValueError("El nombre del producto es obligatorio.")
    if marca not in ["Samsung", "Apple", "Xiaomi"]:
        raise ValueError("La marca debe ser Samsung, Apple o Xiaomi.")

    try:
        precio = float(data.get("precio", 0))
        stock = int(data.get("stock", 0))
    except Exception:
        raise ValueError("El precio y el stock deben ser números válidos.")

    if precio < 0:
        raise ValueError("El precio no puede ser negativo.")
    if stock < 0:
        raise ValueError("El stock no puede ser negativo.")

    return {
        "id": product_id if product_id is not None else str(uuid.uuid4()),
        "nombre": nombre,
        "marca": marca,
        "precio": precio,
        "stock": stock,
        "imagen": imagen or "img/Purple Space Phone Free Logo .png",
        "descripcion": descripcion,
        "estado": estado,
        "destacado": bool(data.get("destacado", False)),
    }


def require_admin(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        header = request.headers.get("Authorization", "")
        token = header.replace("Bearer ", "", 1).strip()
        if not token or not secrets.compare_digest(token, ADMIN_TOKEN):
            return jsonify({"ok": False, "error": "No autorizado. Inicia sesión como administrador."}), 401
        return func(*args, **kwargs)
    return wrapper


@app.get("/api/health")
def health():
    return jsonify({"ok": True, "message": "TecnoPhone API activa"})


@app.post("/api/login")
def login():
    data = request.get_json(silent=True) or {}
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    if email == ADMIN_EMAIL and password == ADMIN_PASSWORD:
        return jsonify({
            "ok": True,
            "token": ADMIN_TOKEN,
            "user": {"email": ADMIN_EMAIL, "rol": "admin", "nombre": "Jorzinho"}
        })

    return jsonify({"ok": False, "error": "Credenciales incorrectas."}), 401


@app.get("/api/products")
def list_products():
    marca = request.args.get("marca", "").strip().lower()
    products = get_products()
    if marca:
        products = [p for p in products if str(p.get("marca", "")).lower() == marca]
    return jsonify({"ok": True, "products": products})


@app.get("/api/products/<product_id>")
def read_product(product_id):
    product = get_product(get_products(), product_id)
    if not product:
        return jsonify({"ok": False, "error": "Producto no encontrado."}), 404
    return jsonify({"ok": True, "product": product})


@app.post("/api/products")
@require_admin
def create_product():
    data = request.get_json(silent=True) or {}
    try:
        product = clean_product(data)
    except ValueError as exc:
        return jsonify({"ok": False, "error": str(exc)}), 400

    with file_lock:
        products = get_products()
        products.append(product)
        save_products(products)

    return jsonify({"ok": True, "product": product}), 201


@app.put("/api/products/<product_id>")
@require_admin
def update_product(product_id):
    data = request.get_json(silent=True) or {}
    with file_lock:
        products = get_products()
        current = get_product(products, product_id)
        if not current:
            return jsonify({"ok": False, "error": "Producto no encontrado."}), 404
        try:
            updated = clean_product({**current, **data}, product_id=current.get("id"))
        except ValueError as exc:
            return jsonify({"ok": False, "error": str(exc)}), 400

        for index, product in enumerate(products):
            if str(product.get("id")) == str(product_id):
                products[index] = updated
                break
        save_products(products)

    return jsonify({"ok": True, "product": updated})


@app.delete("/api/products/<product_id>")
@require_admin
def delete_product(product_id):
    with file_lock:
        products = get_products()
        new_products = [p for p in products if str(p.get("id")) != str(product_id)]
        if len(new_products) == len(products):
            return jsonify({"ok": False, "error": "Producto no encontrado."}), 404
        save_products(new_products)
    return jsonify({"ok": True})


@app.post("/api/checkout")
def checkout():
    data = request.get_json(silent=True) or {}
    items = data.get("items", [])
    if not isinstance(items, list) or not items:
        return jsonify({"ok": False, "error": "El carrito está vacío."}), 400

    with file_lock:
        products = get_products()
        errors = []
        total = 0
        order_items = []

        for item in items:
            product_id = str(item.get("id", ""))
            try:
                quantity = int(item.get("cantidad", item.get("quantity", 1)))
            except Exception:
                quantity = 0

            product = get_product(products, product_id)
            if not product:
                errors.append(f"Producto {product_id} no existe.")
                continue
            if quantity <= 0:
                errors.append(f"Cantidad inválida para {product.get('nombre')}.")
                continue

            stock = int(product.get("stock", 0))
            if quantity > stock:
                errors.append(f"Solo hay {stock} unidades disponibles de {product.get('nombre')}.")
                continue

            price = float(product.get("precio", 0))
            total += price * quantity
            order_items.append({
                "id": product.get("id"),
                "nombre": product.get("nombre"),
                "marca": product.get("marca"),
                "precio": price,
                "cantidad": quantity,
                "subtotal": price * quantity,
            })

        if errors:
            return jsonify({"ok": False, "errors": errors}), 400

        for item in order_items:
            product = get_product(products, item["id"])
            product["stock"] = int(product.get("stock", 0)) - int(item["cantidad"])

        order = {
            "id": str(uuid.uuid4()),
            "items": order_items,
            "total": total,
        }
        orders = read_json(ORDERS_FILE, [])
        if not isinstance(orders, list):
            orders = []
        orders.append(order)

        save_products(products)
        write_json(ORDERS_FILE, orders)

    return jsonify({"ok": True, "order": order, "products": products})


@app.get("/")
def home():
    index = BASE_DIR / "index.html"
    if index.exists():
        return send_from_directory(BASE_DIR, "index.html")
    return jsonify({"ok": True, "message": "TecnoPhone API activa"})


@app.get("/<path:path>")
def serve_frontend(path):
    # Evita que se descarguen archivos internos como app.py, requirements.txt, etc.
    requested = BASE_DIR / path
    if requested.exists() and requested.is_file() and requested.suffix.lower() in ALLOWED_EXTENSIONS:
        return send_from_directory(BASE_DIR, path)

    # Soporte para rutas limpias tipo /Samsung, /Apple, /Xiaomi
    html_path = BASE_DIR / f"{path}.html"
    if html_path.exists():
        return send_from_directory(BASE_DIR, f"{path}.html")

    abort(404)


if __name__ == "__main__":
    port = int(os.getenv("PORT", "10000"))
    app.run(host="0.0.0.0", port=port)
