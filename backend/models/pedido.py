from sqlalchemy import Column, Integer, String, ForeignKey
from backend.db.database import Base

class Pedido(Base):
    __tablename__ = "pedidos"

    id = Column(Integer, primary_key=True, index=True)
    mesa_id = Column(Integer, ForeignKey("mesas.id"), nullable=False)
    producto_id = Column(Integer, ForeignKey("productos.id"), nullable=False)
    cantidad = Column(Integer, default=1)
    opciones = Column(String, nullable=True)   # ej: "papas fritas", "ensalada"
    estado = Column(String, default="pendiente")  # "pendiente", "servido", "cobro"