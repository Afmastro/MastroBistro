from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from backend.db.database import Base
from datetime import datetime

class Turno(Base):
    __tablename__ = "turnos"

    id = Column(Integer, primary_key=True, index=True)
    fecha_inicio = Column(DateTime, default=datetime.utcnow)
    fecha_fin = Column(DateTime, nullable=True)
    layout_inicial = Column(String, nullable=False)  # JSON con disposición original