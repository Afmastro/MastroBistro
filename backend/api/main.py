from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from backend.db.database import SessionLocal, engine, Base
from backend.models.producto import Producto
from backend.models.mesa import Mesa
from backend.models.stock import Stock
from backend.models.pedido import Pedido
from backend.models.turno import Turno
from backend.models.reserva import Reserva
from backend.schemas import ProductoOut, ReservaCreate, ReservaOut, StockOut
from backend.core.security import get_current_user, verificar_admin

Base.metadata.create_all(bind=engine)

app = FastAPI()

# Enable CORS for frontend (adjust in production)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/menu", response_model=list[ProductoOut])
def get_menu(db: Session = Depends(get_db)):
    return db.query(Producto).filter(Producto.disponible == True).all()

@app.post("/reserva", response_model=ReservaOut)
def create_reserva(payload: ReservaCreate, db: Session = Depends(get_db), user=Depends(get_current_user)):
    # Verificar si la mesa existe
    mesa = db.query(Mesa).filter(Mesa.id == payload.mesa_id).first()
    if not mesa:
        raise HTTPException(status_code=404, detail="Mesa no encontrada")

    # Verificar si la mesa ya está reservada en ese horario
    reserva_existente = db.query(Reserva).filter(Reserva.mesa_id == payload.mesa_id, Reserva.fecha_hora == payload.fecha_hora).first()
    if reserva_existente:
        raise HTTPException(status_code=400, detail="Mesa ya reservada en ese horario")

    # Crear la reserva
    reserva = Reserva(cliente=payload.cliente, mesa_id=payload.mesa_id, fecha_hora=payload.fecha_hora)
    db.add(reserva)
    db.commit()
    db.refresh(reserva)

    # Bloquear la mesa (ejemplo: marcar capacidad = 0 o estado ocupado)
    try:
        mesa.capacidad = 0
        db.commit()
    except Exception:
        db.rollback()

    return reserva


@app.put("/stock/{id}", response_model=StockOut)
def update_stock(id: int, cantidad: int, db: Session = Depends(get_db), _=Depends(verificar_admin)):
    stock = db.query(Stock).filter(Stock.id == id).first()
    if not stock:
        raise HTTPException(status_code=404, detail="Stock no encontrado")
    stock.cantidad = cantidad
    if stock.cantidad < stock.umbral:
        # marcar productos que usan este ingrediente como no disponibles
        productos = db.query(Producto).all()
        for p in productos:
            p.disponible = False
    db.commit()
    db.refresh(stock)
    return stock

@app.get("/stock", response_model=list[StockOut])
def get_stock(db: Session = Depends(get_db), user=Depends(get_current_user)):
    return db.query(Stock).all()

@app.get("/reservas", response_model=list[ReservaOut])
def get_reservas(db: Session = Depends(get_db), user=Depends(get_current_user)):
    return db.query(Reserva).all()

