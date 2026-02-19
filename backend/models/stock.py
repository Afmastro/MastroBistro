from sqlalchemy import Column, Integer, String
from backend.db.database import Base

class Stock(Base):
    __tablename__ = "stock"

    id = Column(Integer, primary_key=True, index=True)
    ingrediente = Column(String, unique=True, nullable=False)
    cantidad = Column(Integer, nullable=False)
    umbral = Column(Integer, nullable=False)
