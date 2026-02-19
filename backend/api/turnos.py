from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.db.database import SessionLocal
from backend.models.turno import Turno
import json
from datetime import datetime
from backend.core.security import get_current_user, verificar_admin

router = APIRouter(prefix="/turnos", tags=["turnos"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/abrir")
def abrir_turno(layout: dict, db: Session = Depends(get_db), user=Depends(get_current_user)):
    turno = Turno(layout_inicial=json.dumps(layout))
    db.add(turno)
    db.commit()
    db.refresh(turno)
    return {"msg": "Turno abierto", "turno_id": turno.id}

@router.post("/cerrar/{turno_id}")
def cerrar_turno(turno_id: int, db: Session = Depends(get_db), _=Depends(verificar_admin)):
    turno = db.query(Turno).filter(Turno.id == turno_id).first()
    if not turno:
        return {"msg": "Turno no encontrado"}
    turno.fecha_fin = datetime.utcnow()
    db.commit()
    # Restaurar layout inicial
    layout = json.loads(turno.layout_inicial)
    return {"msg": "Turno cerrado, layout restaurado", "layout": layout}