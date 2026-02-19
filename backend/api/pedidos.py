from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.db.database import SessionLocal
from backend.models.pedido import Pedido
from backend.core.security import get_current_user
from backend.schemas import PedidoCreate, PedidoOut

router = APIRouter(prefix="/pedidos", tags=["pedidos"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/crear", response_model=PedidoOut)
def crear_pedido(payload: PedidoCreate, db: Session = Depends(get_db), user=Depends(get_current_user)):
    # Validate mesa and producto exist
    from backend.models.mesa import Mesa
    from backend.models.producto import Producto

    mesa = db.query(Mesa).filter(Mesa.id == payload.mesa_id).first()
    if not mesa:
        raise HTTPException(status_code=404, detail="Mesa no encontrada")
    producto = db.query(Producto).filter(Producto.id == payload.producto_id).first()
    if not producto:
        raise HTTPException(status_code=404, detail="Producto no encontrado")

    pedido = Pedido(mesa_id=payload.mesa_id, producto_id=payload.producto_id, cantidad=payload.cantidad, opciones=payload.opciones)
    db.add(pedido)
    db.commit()
    db.refresh(pedido)
    return pedido


@router.get("/mesa/{mesa_id}", response_model=list[PedidoOut])
def listar_pedidos_mesa(mesa_id: int, db: Session = Depends(get_db), user=Depends(get_current_user)):
    return db.query(Pedido).filter(Pedido.mesa_id == mesa_id).all()
