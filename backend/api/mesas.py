from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from backend.db.database import SessionLocal
from backend.models.mesa import Mesa
from backend.core.security import get_current_user, verificar_admin
from backend.schemas import MesaOut

router = APIRouter(prefix="/mesas", tags=["Mesas"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


class MesaIniciar(BaseModel):
    comensales: int


@router.get("/", response_model=list[MesaOut])
def listar_mesas(db: Session = Depends(get_db)):
    return db.query(Mesa).all()


@router.put("/{mesa_id}", response_model=MesaOut)
def actualizar_mesa(mesa_id: int, estado: str, db: Session = Depends(get_db), _=Depends(verificar_admin)):
    mesa = db.query(Mesa).filter(Mesa.id == mesa_id).first()
    if not mesa:
        raise HTTPException(status_code=404, detail="Mesa no encontrada")
    mesa.estado = estado
    db.commit()
    db.refresh(mesa)
    return mesa


@router.put("/iniciar/{mesa_id}", response_model=MesaOut)
def iniciar_mesa(mesa_id: int, payload: MesaIniciar, db: Session = Depends(get_db), user=Depends(get_current_user)):
    mesa = db.query(Mesa).filter(Mesa.id == mesa_id).first()
    if not mesa:
        raise HTTPException(status_code=404, detail="Mesa no encontrada")
    mesa.estado = "ocupada"
    mesa.user_id = user.id
    mesa.comensales = payload.comensales
    db.commit()
    db.refresh(mesa)
    return mesa
