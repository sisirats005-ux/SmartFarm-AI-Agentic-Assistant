from fastapi import APIRouter, Depends
from ..routes.auth import get_current_user
from ..services.rag_service import RAGService
from .. import schemas, models

router = APIRouter(prefix="/rag", tags=["Government Schemes RAG"])

@router.get("/schemes", response_model=schemas.GovernmentSchemesResponse)
def search_schemes(
    query: str,
    current_user: models.User = Depends(get_current_user)
):
    # Query RAG database for matching schemes
    raw_results = RAGService.query(query, category="scheme")
    
    schemes = []
    for doc in raw_results:
        schemes.append(
            schemas.GovernmentSchemeItem(
                name=doc["name"],
                benefits=doc["benefits"],
                eligibility=doc.get("eligibility", []),
                required_documents=doc.get("documents", []),
                application_url=doc["url"]
            )
        )
        
    return {"schemes": schemes}
