from fastapi import APIRouter, Depends
from ..routes.auth import get_current_user
from .. import schemas, models
import random

router = APIRouter(prefix="/weather", tags=["Weather & Irrigation"])

@router.post("/irrigation", response_model=schemas.WeatherIrrigationResponse)
def get_irrigation_schedule(
    payload: schemas.WeatherIrrigationRequest,
    current_user: models.User = Depends(get_current_user)
):
    # Simulated 7-day forecast for the user's location (e.g. Palakkad)
    forecast = [
        {"day": "Monday", "temp_range": "24C - 31C", "humidity": 82, "rainfall_mm": 12.5, "condition": "Heavy Rain"},
        {"day": "Tuesday", "temp_range": "25C - 32C", "humidity": 78, "rainfall_mm": 4.2, "condition": "Light Showers"},
        {"day": "Wednesday", "temp_range": "26C - 33C", "humidity": 70, "rainfall_mm": 0.0, "condition": "Partly Cloudy"},
        {"day": "Thursday", "temp_range": "27C - 34C", "humidity": 65, "rainfall_mm": 0.0, "condition": "Sunny"},
        {"day": "Friday", "temp_range": "26C - 33C", "humidity": 68, "rainfall_mm": 0.0, "condition": "Sunny"},
        {"day": "Saturday", "temp_range": "25C - 32C", "humidity": 75, "rainfall_mm": 2.5, "condition": "Cloudy"},
        {"day": "Sunday", "temp_range": "24C - 31C", "humidity": 80, "rainfall_mm": 8.0, "condition": "Rain"}
    ]

    # Water requirement based on Penman-Monteith reference crop evapotranspiration (ETo)
    # Target CWR = ETo * Kc (Crop Coefficient).
    # Paddy has high Kc (1.1 - 1.25), requires standing water.
    # If soil moisture is low, NIR is higher.
    
    base_requirement = 4500.0  # liters/hectare for standard growth day
    crop_factor = 1.2 if "rice" in payload.crop_name.lower() or "paddy" in payload.crop_name.lower() else 0.8
    moisture_defic = max(0.0, (60.0 - payload.soil_moisture) / 60.0) # Assume 60% is target capacity
    
    net_requirement = round(base_requirement * crop_factor * moisture_defic, 1)

    # Irrigation rule logic
    if forecast[0]["rainfall_mm"] > 10.0:
        net_requirement = 0.0
        schedule = "Pause all drip systems today due to high expected rainfall (12.5mm)."
        alert = "Monsoon warning: Expect heavy downpour in Palakkad. Ensure proper farm drainage."
    elif payload.soil_moisture > 75.0:
        net_requirement = 0.0
        schedule = f"Soil moisture is at a high {payload.soil_moisture}%. Keep pumps offline."
        alert = None
    else:
        schedule = f"Irrigate for 45 minutes in the morning (6:00 AM) and 30 minutes in the evening (5:30 PM). Apply {net_requirement} Liters per Hectare."
        alert = None

    return {
        "forecast": forecast,
        "net_irrigation_requirement_liters_per_hectare": net_requirement,
        "daily_schedule": schedule,
        "weather_alert": alert
    }
