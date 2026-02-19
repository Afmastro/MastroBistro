from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.db.database import SessionLocal
from backend.models.producto import Producto
from backend.core.security import verificar_admin, get_current_user
from backend.schemas import ProductoCreate as ProductoCreateSchema, ProductoOut

router = APIRouter(prefix="/productos", tags=["productos"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/create", response_model=ProductoOut)
def crear_producto(producto_data: ProductoCreateSchema, db: Session = Depends(get_db), _=Depends(verificar_admin)):
    producto = Producto(
        nombre=producto_data.nombre,
        precio=producto_data.precio,
        disponible=producto_data.disponible,
        descripcion=producto_data.descripcion,
        categoria=producto_data.categoria,
    )
    db.add(producto)
    db.commit()
    db.refresh(producto)
    return producto


@router.get("/", response_model=list[ProductoOut])
def listar_productos(db: Session = Depends(get_db)):
    return db.query(Producto).all()


@router.put("/baja/{producto_id}")
def dar_baja_producto(producto_id: int, db: Session = Depends(get_db), _=Depends(verificar_admin)):
    producto = db.query(Producto).filter(Producto.id == producto_id).first()
    if not producto:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    producto.disponible = False
    db.commit()
    return {"msg": "Producto dado de baja"}
