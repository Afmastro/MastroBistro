from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="MastroBistro API", version="1.0.0")

# Allow CORS from frontend (adjust origins for production)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check endpoints
@app.get("/")
def health_check():
    return {"status": "ok", "message": "MastroBistro API is running"}

@app.get("/health")
def health():
    return {"status": "healthy"}

from backend.db.database import engine, Base


@app.on_event("startup")
def on_startup():
    # Ensure all model modules are imported so SQLAlchemy can create tables
    import backend.models.user
    import backend.models.producto
    import backend.models.mesa
    import backend.models.pedido
    import backend.models.turno
    import backend.models.stock
    import backend.models.reserva

    # Create tables (safe on repeated runs) in the worker process
    Base.metadata.create_all(bind=engine)

# Import and register all routers
try:
    from backend.api.mesas import router as mesas_router
    app.include_router(mesas_router)
except Exception as e:
    print(f"Warning: Could not load mesas router - {e}")

try:
    from backend.api.productos import router as productos_router
    app.include_router(productos_router)
except Exception as e:
    print(f"Warning: Could not load productos router - {e}")

try:
    from backend.api.pedidos import router as pedidos_router
    app.include_router(pedidos_router)
except Exception as e:
    print(f"Warning: Could not load pedidos router - {e}")

try:
    from backend.api.users import router as users_router
    app.include_router(users_router)
except Exception as e:
    print(f"Warning: Could not load users router - {e}")

try:
    from backend.api.turnos import router as turnos_router
    app.include_router(turnos_router)
except Exception as e:
    print(f"Warning: Could not load turnos router - {e}")

try:
    from backend.api.auth import router as auth_router
    app.include_router(auth_router)
except Exception as e:
    print(f"Warning: Could not load auth router - {e}")