from pydantic import BaseModel, Field
from typing import List, Optional, Dict
from datetime import datetime, date

# Auth / User Schemas
class UserBase(BaseModel):
    username: str
    name: str
    phone: str
    state: Optional[str] = "Kerala"
    district: Optional[str] = "Palakkad"
    preferred_language: Optional[str] = "Malayalam"

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class UserLogin(BaseModel):
    username: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

# Soil Report Schemas
class SoilReportBase(BaseModel):
    ph: float
    nitrogen: float
    phosphorus: float
    potassium: float
    organic_carbon: Optional[float] = 0.5

class SoilReportCreate(SoilReportBase):
    pass

class SoilReportResponse(SoilReportBase):
    id: int
    user_id: int
    tested_at: datetime

    class Config:
        from_attributes = True

# Cultivation Schemas
class CultivationBase(BaseModel):
    crop_name: str
    land_area_hectares: float
    sowing_date: date
    expected_harvest_date: Optional[date] = None
    status: Optional[str] = "ACTIVE"

class CultivationCreate(CultivationBase):
    pass

class CultivationResponse(CultivationBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True

# Pest Scan Schemas
class PestScanBase(BaseModel):
    image_url: str
    diagnosed_disease: Optional[str] = None
    confidence_score: Optional[float] = None
    remedy_suggested: Optional[str] = None

class PestScanCreate(PestScanBase):
    pass

class PestScanResponse(PestScanBase):
    id: int
    user_id: int
    scanned_at: datetime

    class Config:
        from_attributes = True

# Advisory & Diagnostics Request/Response Schemas
class CropAdvisoryRequest(BaseModel):
    soil_ph: float
    n_val: float
    p_val: float
    k_val: float
    season: str

class CropRecommendation(BaseModel):
    crop_name: str
    match_percentage: float
    justification: str
    suitability_factors: List[str]

class CropAdvisoryResponse(BaseModel):
    recommendations: List[CropRecommendation]
    land_preparation: str

class FertilizerRecommendationResponse(BaseModel):
    crop_name: str
    n_deficit: float
    p_deficit: float
    k_deficit: float
    urea_needed_kg_per_acre: float
    ssp_needed_kg_per_acre: float
    mop_needed_kg_per_acre: float
    fertilization_timeline: Dict[str, str]
    organic_alternatives: List[str]

class WeatherIrrigationRequest(BaseModel):
    crop_name: str
    growth_stage_days: int
    soil_moisture: float

class WeatherForecastItem(BaseModel):
    day: str
    temp_range: str
    humidity: int
    rainfall_mm: float
    condition: str

class WeatherIrrigationResponse(BaseModel):
    forecast: List[WeatherForecastItem]
    net_irrigation_requirement_liters_per_hectare: float
    daily_schedule: str
    weather_alert: Optional[str] = None

class MandiPriceItem(BaseModel):
    mandi_name: str
    price_per_quintal: float
    distance_km: float

class PriceForecast(BaseModel):
    expected_price: float
    trend: str  # UPWARD, DOWNWARD, STABLE
    confidence: float

class MarketInsightsResponse(BaseModel):
    crop_name: str
    district: str
    current_avg_price: float
    historical_price_30_days_ago: float
    forecast: PriceForecast
    nearby_mandis: List[MandiPriceItem]

class GovernmentSchemeItem(BaseModel):
    name: str
    benefits: str
    eligibility: List[str]
    required_documents: List[str]
    application_url: str

class GovernmentSchemesResponse(BaseModel):
    schemes: List[GovernmentSchemeItem]

class TaskItem(BaseModel):
    week: int
    activity: str
    status: str

class FarmPlanResponse(BaseModel):
    crop_name: str
    estimated_yield_tons_per_hectare: float
    estimated_cultivation_cost_rs_per_acre: float
    estimated_revenue_rs_per_acre: float
    estimated_net_profit_rs_per_acre: float
    roi_percentage: float
    calendar: List[TaskItem]
