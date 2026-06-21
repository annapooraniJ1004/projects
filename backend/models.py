from sqlalchemy import Column, Integer, String, Float
from database import Base

class Provider(Base):

    __tablename__ = "providers"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(String)

    service = Column(String)

    rating = Column(Float)

    price = Column(Integer)

    location = Column(String)

    image = Column(String)