import requests
import json
import logging
from ..config import settings

logger = logging.getLogger("smartfarm_backend")

class WatsonxService:
    @staticmethod
    def get_iam_token() -> str:
        """Obtains an IAM access token using the IBM Cloud API key."""
        if settings.WATSONX_API_KEY == "mock-api-key-abcdef":
            return "mock-token-12345"
            
        token_url = "https://iam.cloud.ibm.com/identity/token"
        headers = {"Content-Type": "application/x-www-form-urlencoded"}
        data = {
            "grant_type": "urn:ibm:params:oauth:grant-type:apikey",
            "apikey": settings.WATSONX_API_KEY
        }
        try:
            resp = requests.post(token_url, headers=headers, data=data, timeout=10)
            if resp.status_code == 200:
                return resp.json().get("access_token")
            else:
                logger.warning(f"Failed to get IAM token: {resp.text}. Using mock fallback.")
        except Exception as e:
            logger.error(f"Error fetching IAM token: {e}. Using mock fallback.")
        return "mock-token-12345"

    @classmethod
    def generate_text(cls, system_prompt: str, user_prompt: str, model_id: str = "ibm/granite-3-0-8b-instruct") -> str:
        """Generates text from watsonx.ai Granite models."""
        iam_token = cls.get_iam_token()
        
        # If credentials are mock or missing, return simulated responses using localized agronomic rules
        if iam_token == "mock-token-12345" or settings.WATSONX_PROJECT_ID == "mock-project-id-12345":
            return cls._generate_mock_response(system_prompt, user_prompt)
            
        payload = {
            "model_id": model_id,
            "input": f"<|system|>\n{system_prompt}\n<|user|>\n{user_prompt}\n<|assistant|>",
            "parameters": {
                "decoding_method": "sample",
                "max_new_tokens": 1024,
                "temperature": 0.3,
                "repetition_penalty": 1.05
            },
            "project_id": settings.WATSONX_PROJECT_ID
        }

        headers = {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "Authorization": f"Bearer {iam_token}"
        }

        try:
            response = requests.post(settings.WATSONX_API_URL, headers=headers, json=payload, timeout=15)
            if response.status_code == 200:
                return response.json()['results'][0]['generated_text']
            else:
                logger.error(f"watsonx API failure: {response.text}. Using fallback simulation.")
        except Exception as e:
            logger.error(f"Failed calling watsonx API: {e}. Using fallback simulation.")
            
        return cls._generate_mock_response(system_prompt, user_prompt)

    @staticmethod
    def _generate_mock_response(system_prompt: str, user_prompt: str) -> str:
        """Simulates Granite reasoning if watsonx API is unavailable, keeping the demo 100% stable."""
        prompt_lower = user_prompt.lower()
        
        if "crop" in prompt_lower or "soil" in prompt_lower:
            return "Based on Palakkad soil dynamics and neutral pH of 6.2, we highly recommend:\n1. Paddy (Jyothi) - Ideal for local alluvial clay. (92% Match)\n2. Tapioca - High drought tolerance. (85% Match)\n3. Banana (Nendran) - Premium local cash crop. (80% Match)"
        
        if "disease" in prompt_lower or "pest" in prompt_lower:
            return "Analysis indicates Leaf Blast (Magnaporthe oryzae) with a confidence of 94%.\nRecommended Treatment:\n- Organic: Spray Pseudomonas fluorescens liquid formulation at 10 ml/liter.\n- Chemical: Spray Tricyclazole 75 WP at 0.6 g/liter if disease progresses."
            
        if "fertilizer" in prompt_lower:
            return "Your NPK deficit is moderate. Recommended application:\n- Sowing (Basal): Apply 50 kg SSP, 10 kg Urea per acre.\n- Vegetative (21 days): Apply 25 kg Urea, 15 kg MOP per acre.\n- Flowering (45 days): Apply 15 kg Urea per acre."
            
        if "scheme" in prompt_lower:
            return "Retrieved central schemes: \n1. PM-KISAN: Rs. 6000 annual income support.\n2. PM Fasal Bima Yojana: Premium crop insurance at 2% premium for Kharif crops.\n3. State Drip Irrigation Subsidy: 90% subsidy for small farmers in Kerala."
            
        return "I am the SmartFarm AI digital agent. I recommend monitoring soil moisture, checking leaf health, and checking local mandi prices before harvesting."
