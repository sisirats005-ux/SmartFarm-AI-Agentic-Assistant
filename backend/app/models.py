from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Date
from sqlalchemy.orm import relationship
import datetime
from .database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    name = Column(String, nullable=False)
    phone = Column(String, unique=True, index=True, nullable=False)
    state = Column(String, default="Kerala")
    district = Column(String, default="Palakkad")
    preferred_language = Column(String, default="Malayalam")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    soil_reports = relationship("SoilReport", back_populates="owner", cascade="all, delete-orphan")
    cultivations = relationship("Cultivation", back_populates="owner", cascade="all, delete-orphan")
    pest_scans = relationship("PestScan", back_populates="owner", cascade="all, delete-orphan")

class SoilReport(Base):
    __tablename__ = "soil_reports"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    ph = Column(Float, nullable=False)
    nitrogen = Column(Float, nullable=False)
    phosphorus = Column(Float, nullable=False)
    potassium = Column(Float, nullable=False)
    organic_carbon = Column(Float, default=0.5)
    tested_at = Column(DateTime, default=datetime.datetime.utcnow)

    owner = relationship("User", back_populates="soil_reports")

class Cultivation(Base):
    __tablename__ = "cultivations"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    crop_name = Column(String, nullable=False)
    land_area_hectares = Column(Float, nullable=False)
    sowing_date = Column(Date, nullable=False)
    expected_harvest_date = Column(Date, nullable=True)
    status = Column(String, default="ACTIVE")  # ACTIVE, HARVESTED, FAILED
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    owner = relationship("User", back_populates="cultivations")

class PestScan(Base):
    __tablename__ = "pest_scans"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    image_url = Column(String, nullable=False)
    diagnosed_disease = Column(String, nullable=True)
    confidence_score = Column(Float, nullable=True)
    remedy_suggested = Column(String, nullable=True)
    scanned_at = Column(DateTime, default=datetime.datetime.utcnow)

    owner = relationship("User", back_populates="pest_scans")
