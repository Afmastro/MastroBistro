from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from backend.db.database import SessionLocal
from backend.models.user import User
from backend.core.security import get_password_hash

router = APIRouter(prefix="/users", tags=["users"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

class UserCreate(BaseModel):
    id: int
    nombre: str
    email: str
    password: str
    rol: str = "user"


@router.post("/create")
def create_user(payload: UserCreate, db: Session = Depends(get_db)):
    # Verificar que el ID o email no exista
    existing = db.query(User).filter(User.id == payload.id).first()
    if existing:
        raise HTTPException(status_code=400, detail="ID ya existe")
    existing_email = db.query(User).filter(User.email == payload.email).first()
    if existing_email:
        raise HTTPException(status_code=400, detail="Email ya registrado")
    hashed = get_password_hash(payload.password)
    user = User(id=payload.id, nombre=payload.nombre, email=payload.email, password=hashed, rol=payload.rol)
    db.add(user)
    db.commit()
    db.refresh(user)
    return {"msg": "Usuario creado", "user": {"id": user.id, "nombre": user.nombre, "rol": user.rol}}