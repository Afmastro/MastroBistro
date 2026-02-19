from sqlalchemy import Column, Integer, String, ForeignKey
from backend.db.database import Base

class Mesa(Base):
    __tablename__ = "mesas"

    id = Column(Integer, primary_key=True, index=True)
    x = Column(Integer, nullable=False)
    y = Column(Integer, nullable=False)
    forma = Column(String, nullable=False)
    estado = Column(String, default="vacio")
    user_id = Column(Integer, ForeignKey('users.id'), nullable=True)
    comensales = Column(Integer, nullable=True)