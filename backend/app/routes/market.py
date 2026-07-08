from fastapi import APIRouter, Depends
from ..routes.auth import get_current_user
from .. import schemas, models

router = APIRouter(prefix="/market", tags=["Market Intelligence"])

@router.get("/prices", response_model=schemas.MarketInsightsResponse)
def get_market_insights(
    crop_name: str,
    current_user: models.User = Depends(get_current_user)
):
    district = current_user.district
    
    # Mandi coordinates relative price database
    mandis_database = {
        "Palakkad": [
            {"mandi_name": "Palakkad Town Mandi", "price_per_quintal": 2250.0, "distance_km": 4.5},
            {"mandi_name": "Alathur Wholesale Market", "price_per_quintal": 2210.0, "distance_km": 18.2},
            {"mandi_name": "Mannarkkad Sub-Market", "price_per_quintal": 2190.0, "distance_km": 32.0}
        ],
        "default": [
            {"mandi_name": "District Central Mandi", "price_per_quintal": 2100.0, "distance_km": 10.0},
            {"mandi_name": "State Border Wholesale", "price_per_quintal": 2050.0, "distance_km": 25.5}
        ]
    }
    
    mandis = mandis_database.get(district, mandis_database["default"])
    
    # Calculate price parameters
    avg_price = sum(m["price_per_quintal"] for m in mandis) / len(mandis)
    hist_price = avg_price - 120.0  # Assumes 30 days ago it was slightly cheaper
    
    # Granite simulated forecasting engine output
    trend = "UPWARD"
    conf = 0.88
    exp_price = avg_price * 1.065 # 6.5% growth projected
    
    return {
        "crop_name": crop_name,
        "district": district,
        "current_avg_price": round(avg_price, 2),
        "historical_price_30_days_ago": round(hist_price, 2),
        "forecast": {
            "expected_price": round(exp_price, 2),
            "trend": trend,
            "confidence": conf
        },
        "nearby_mandis": mandis
    }
