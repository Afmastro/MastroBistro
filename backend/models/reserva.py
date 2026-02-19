from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from backend.db.database import Base
from datetime import datetime

class Reserva(Base):
    __tablename__ = "reservas"

    id = Column(Integer, primary_key=True, index=True)
    cliente = Column(String, nullable=False)
    mesa_id = Column(Integer, ForeignKey("mesas.id"), nullable=False)
    fecha_hora = Column(DateTime, nullable=False)
    mesa = relationship("Mesa")
