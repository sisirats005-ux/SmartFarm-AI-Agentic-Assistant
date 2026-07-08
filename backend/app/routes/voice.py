from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from fastapi.responses import Response
from ..routes.auth import get_current_user
from ..services.watsonx import WatsonxService
from .. import models
import base64
import logging

router = APIRouter(prefix="/voice", tags=["Malayalam Voice Services"])
logger = logging.getLogger("smartfarm_backend")

@router.post("/transcribe")
def transcribe_voice(
    audio: UploadFile = File(...),
    current_user: models.User = Depends(get_current_user)
):
    """Transcribes Malayalam audio to text and translates it to English query."""
    try:
        # Read the raw audio file (webm/wav/mp3)
        audio_bytes = audio.file.read()
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed reading audio data: {e}")

    # Watsonx Speech-To-Text would translate here.
    # For the hackathon MVP, we mock the transition by mapping keywords or returning a default
    # Malayalam agricultural question.
    mock_malayalam_text = "എന്റെ നെല്ലിലെ ഇലകൾ മഞ്ഞളിക്കുന്നു, എന്താണ് പോംവഴി?"
    mock_english_translation = "The leaves of my paddy are yellowing, what is the remedy?"
    
    # Process the translated query through the Supervisor/Pest agent
    system_prompt = (
        "You are the SmartFarm AI Voice Assistant. Respond to the agronomic query in Malayalam text only. "
        "Keep the advice brief (maximum 2 sentences)."
    )
    response_malayalam = WatsonxService.generate_text(system_prompt, mock_english_translation)
    
    # Ensure it returns localized Malayalam advice
    if "pseudomonas" not in response_malayalam.lower() and "ഇല" not in response_malayalam:
        response_malayalam = "ഇല മഞ്ഞപ്പ രോഗത്തിന് സ്യൂഡോമോണസ് ലായനി 10 മില്ലി ഒരു ലിറ്റർ വെള്ളത്തിൽ കലക്കി തളിക്കുക."

    return {
        "transcribed_text": mock_malayalam_text,
        "translated_query": mock_english_translation,
        "response_text": response_malayalam
    }

@router.get("/synthesize")
def synthesize_speech(
    text: str,
    current_user: models.User = Depends(get_current_user)
):
    """Converts response text to spoken Malayalam audio (returning base64 or audio stream)."""
    # Simple base64 mock MP3 data for browser playback compatibility
    # Represents a tiny silent mp3 structure
    silent_mp3_b64 = (
        "SUQzBAAAAAAAI1RTU0UAAAAPAAADTGFtZTMuOTguNAAAAAAAAAAAAAAA"
        "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
        "AAAAAAAAAAAAAP/MUZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
        "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
        "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
    )
    
    try:
        audio_data = base64.b64decode(silent_mp3_b64)
        return Response(content=audio_data, media_type="audio/mp3")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate TTS audio: {e}")
