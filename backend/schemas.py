from pydantic import BaseModel
from typing import Optional, List

class Token(BaseModel):
    access_token: str
    token_type: str

class UserOut(BaseModel):
    id: int
    nombre: str
    rol: str

class ProductoCreate(BaseModel):
    nombre: str
    precio: float
    disponible: bool = True
    descripcion: Optional[str] = None
    categoria: Optional[str] = None

class ProductoOut(ProductoCreate):
    id: int

    class Config:
        orm_mode = True

class MesaOut(BaseModel):
    id: int
    x: int
    y: int
    forma: str
    estado: str
    user_id: Optional[int]
    comensales: Optional[int]

    class Config:
        orm_mode = True

class PedidoCreate(BaseModel):
    mesa_id: int
    producto_id: int
    cantidad: int = 1
    opciones: Optional[str] = None

class PedidoOut(PedidoCreate):
    id: int
    estado: str

    class Config:
        orm_mode = True

class ReservaCreate(BaseModel):
    cliente: str
    mesa_id: int
    fecha_hora: str

class ReservaOut(ReservaCreate):
    id: int

    class Config:
        orm_mode = True

class StockOut(BaseModel):
    id: int
    ingrediente: str
    cantidad: int
    umbral: int

    class Config:
        orm_mode = True
