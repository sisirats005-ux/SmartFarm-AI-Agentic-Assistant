import axios from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
});

// Request interceptor to attach JWT token if present
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('smartfarm_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Robust API caller helper with high-fidelity mock fallback
export async function apiCall(method, url, data = null, options = {}) {
  try {
    const config = {
      method,
      url,
      ...options
    };
    if (data) {
      if (options.headers?.['Content-Type'] === 'multipart/form-data') {
        config.data = data;
      } else {
        config.data = data;
      }
    }
    const response = await apiClient(config);
    return response.data;
  } catch (error) {
    console.warn(`FastAPI Backend offline/error at [${method.toUpperCase()} ${url}]. Falling back to mock data...`, error);
    
    // Check if network error or server down, show warning toast once
    if (!error.response && !window.backend_alerted) {
      window.backend_alerted = true;
      toast('FastAPI backend is offline. Running in Demo Mock mode.', {
        icon: '💡',
        style: {
          background: '#101720',
          color: '#34d399',
          border: '1px solid rgba(16, 185, 129, 0.2)'
        }
      });
    }

    return getMockFallback(url, data, options);
  }
}

// Generate realistic mock datasets matching FastAPI response schemas
function getMockFallback(url, data, options) {
  const cleanUrl = url.split('?')[0];

  if (cleanUrl.endsWith('/auth/login')) {
    return {
      access_token: 'mock_jwt_token_for_hackathon_demo',
      token_type: 'bearer'
    };
  }

  if (cleanUrl.endsWith('/auth/register')) {
    return {
      id: 102,
      username: data?.username || 'farmer_102',
      name: data?.name || 'Kishore Palakkad',
      phone: data?.phone || '+91 94471 23456',
      state: data?.state || 'Kerala',
      district: data?.district || 'Palakkad',
      preferred_language: data?.preferred_language || 'Malayalam',
      created_at: new Date().toISOString()
    };
  }

  if (cleanUrl.endsWith('/advise/crop')) {
    return {
      recommendations: [
        {
          crop_name: "Paddy (Jyothi)",
          match_percentage: 94.0,
          justification: `Alluvial clay in Palakkad is ideal for water retention. soil pH ${data?.soil_ph || 6.2} matches Paddy requirements perfectly.`,
          suitability_factors: ["High water holding capacity", "Adequate warm temp during tillering", "High fertility compatibility"]
        },
        {
          crop_name: "Banana (Nendran)",
          match_percentage: 88.0,
          justification: "Soil texture supports deep root structures. Moderate potash availability enhances fruit size and sweetness.",
          suitability_factors: ["Good soil drainage", "Moderate potassium availability", "High market value"]
        },
        {
          crop_name: "Tapioca",
          match_percentage: 82.0,
          justification: "Highly robust tuber crop, ideal for soils with lower initial nitrogen levels. Needs minimal maintenance.",
          suitability_factors: ["Drought tolerance", "Requires low nitrogen inputs", "Loose gravel soil compatibility"]
        }
      ],
      land_preparation: "Deep plough the field twice to a depth of 30 cm. Incorporate 5-6 tons of well-rotted farmyard manure per acre during the final ploughing to improve soil organic carbon content. Create raised beds of 15 cm height for crops like Tapioca or Banana."
    };
  }

  if (cleanUrl.endsWith('/advise/fertilizer')) {
    const n_def = 55.0;
    const p_def = 28.0;
    const k_def = 20.0;
    return {
      crop_name: data?.crop_name || "Paddy (Jyothi)",
      n_deficit: n_def,
      p_deficit: p_def,
      k_deficit: k_def,
      urea_needed_kg_per_acre: Math.round(n_def / 0.46),
      ssp_needed_kg_per_acre: Math.round(p_def / 0.16),
      mop_needed_kg_per_acre: Math.round(k_def / 0.60),
      fertilization_timeline: {
        "Basal (Sowing)": "Apply 80% SSP and 20% Urea as base fertilizer during sowing.",
        "Vegetative (21 days)": "Top dress with 50% Urea and 50% MOP to boost vegetative growth.",
        "Flowering (45 days)": "Apply remaining Urea and MOP for healthy flower/grain setting."
      },
      organic_alternatives: ["Compost manure", "Neem Cake powder application", "Vermicompost"]
    };
  }

  if (cleanUrl.endsWith('/pest/diagnose')) {
    return {
      id: 88,
      user_id: 102,
      image_url: 'static/uploads/mock_leaf_blast.jpg',
      diagnosed_disease: "Leaf Blast (Magnaporthe oryzae)",
      confidence_score: 0.942,
      remedy_suggested: "Organic: Spray Pseudomonas fluorescens liquid formulation at 10 ml/liter. Chemical: Apply Tricyclazole 75 WP at 0.6 g/liter if severity index increases.",
      scanned_at: new Date().toISOString()
    };
  }

  if (cleanUrl.endsWith('/market/prices')) {
    return {
      crop_name: "Rice",
      district: "Palakkad",
      current_avg_price: 2216.67,
      historical_price_30_days_ago: 2096.67,
      forecast: {
        expected_price: 2360.75,
        trend: "UPWARD",
        confidence: 89.0
      },
      nearby_mandis: [
        { mandi_name: "Palakkad Town Mandi", price_per_quintal: 2250, distance_km: 4.5 },
        { mandi_name: "Alathur Wholesale Market", price_per_quintal: 2210, distance_km: 18.2 },
        { mandi_name: "Mannarkkad Sub-Market", price_per_quintal: 2190, distance_km: 32.0 }
      ]
    };
  }

  if (cleanUrl.endsWith('/rag/schemes')) {
    return {
      schemes: [
        {
          name: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
          benefits: "Income support of Rs. 6000 per year in three equal installments of Rs. 2000 directly into the bank accounts of farmers.",
          eligibility: ["Small and marginal landholder farmer families", "Own cultivable land titles", "Citizens of India"],
          required_documents: ["Land Possession Certificate", "Aadhaar Card", "Bank Account Passbook", "Mobile linked with Aadhaar"],
          application_url: "https://pmkisan.gov.in"
        },
        {
          name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
          benefits: "Low-premium crop insurance covers against natural disasters, drought, floods, pest epidemics. Premium capped at 1.5%-2% depending on crops.",
          eligibility: ["All food crops & oilseeds in notified areas", "Tenant farmers are also eligible"],
          required_documents: ["Land tax receipt / land tenancy agreements", "Aadhaar Card", "Sowing Certificate"],
          application_url: "https://pmfby.gov.in"
        },
        {
          name: "Kerala Micro-Irrigation Drip Subsidy (PMKSY)",
          benefits: "90% financial cost subsidy on purchase and setup installation of drip irrigation arrays, micro-sprinklers, and pipeline connectors.",
          eligibility: ["Farmers holding cultivable land in Kerala", "Must have working water source wells"],
          required_documents: ["Land Possession Certificate", "Ration Card", "Detailed Micro-Irrigation Blueprints"],
          application_url: "https://keralaagriculture.gov.in"
        }
      ]
    };
  }

  if (cleanUrl.endsWith('/voice/transcribe')) {
    return {
      transcribed_text: "എന്റെ നെല്ലിലെ ഇലകൾ മഞ്ഞളിക്കുന്നു",
      translated_query: "The leaves of my paddy are yellowing, what is the remedy?",
      response_text: "ഇല മഞ്ഞപ്പ രോഗത്തിന് സ്യൂഡോമോണസ് ലായനി 10 മില്ലി ഒരു ലിറ്റർ വെള്ളത്തിൽ കലക്കി തളിക്കുക."
    };
  }

  if (cleanUrl.endsWith('/weather/irrigation')) {
    return {
      forecast: [
        { day: "Monday", temp_range: "24C - 31C", humidity: 82, rainfall_mm: 12.5, condition: "Heavy Rain" },
        { day: "Tuesday", temp_range: "25C - 32C", humidity: 78, rainfall_mm: 4.2, condition: "Light Showers" },
        { day: "Wednesday", temp_range: "26C - 33C", humidity: 70, rainfall_mm: 0.0, condition: "Partly Cloudy" },
        { day: "Thursday", temp_range: "27C - 34C", humidity: 65, rainfall_mm: 0.0, condition: "Sunny" },
        { day: "Friday", temp_range: "26C - 33C", humidity: 68, rainfall_mm: 0.0, condition: "Sunny" },
        { day: "Saturday", temp_range: "25C - 32C", humidity: 75, rainfall_mm: 2.5, condition: "Cloudy" },
        { day: "Sunday", temp_range: "24C - 31C", humidity: 80, rainfall_mm: 8.0, condition: "Rain" }
      ],
      net_irrigation_requirement_liters_per_hectare: 1800.0,
      daily_schedule: "Irrigate for 35 minutes in the morning (6:00 AM) and 20 minutes in the evening (5:30 PM). Apply 1,800 Liters per Hectare.",
      weather_alert: "Warning: High temperature of 34°C expected on Thursday. Increase drip duration by 10% if soil moisture drops below 40%."
    };
  }

  return {};
}

export default apiClient;
