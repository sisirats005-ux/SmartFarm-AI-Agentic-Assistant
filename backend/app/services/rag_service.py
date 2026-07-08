import os
import math
from typing import List, Dict, Any, Optional

class RAGService:
    # In-memory document store containing agricultural standards
    _documents: List[Dict[str, Any]] = [
        {
            "id": "scheme_pm_kisan",
            "category": "scheme",
            "name": "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
            "content": "PM-KISAN is a central sector scheme providing income support of Rs. 6000 per year in three equal installments to all landholding farmer families across the country. Eligibility: Landholder status, Aadhaar linked account. Excludes tax-paying professionals, institutional landholders.",
            "benefits": "Rs. 6000 per year in three installments directly transferred to bank accounts.",
            "eligibility": ["All landholding farmer families", "Aadhaar authentication mandatory"],
            "documents": ["Land ownership proof", "Aadhaar Card", "Bank Passbook"],
            "url": "https://pmkisan.gov.in"
        },
        {
            "id": "scheme_pmfby",
            "category": "scheme",
            "name": "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
            "content": "PMFBY offers comprehensive crop insurance against natural risks from sowing to harvesting. Premium: 2% for Kharif crops, 1.5% for Rabi, 5% for horticultural/commercial crops. The balance premium is paid by the Government.",
            "benefits": "Financial support to stabilize farmer income during crop damage from natural calamities.",
            "eligibility": ["All farmers including sharecroppers", "Cultivating notified crops in notified areas"],
            "documents": ["Sowing certificate", "Land lease agreement or tax receipt", "ID card"],
            "url": "https://pmfby.gov.in"
        },
        {
            "id": "scheme_kerala_drip",
            "category": "scheme",
            "name": "Kerala Micro-Irrigation Drip Subsidy (PMKSY)",
            "content": "Under Per Drop More Crop (PMKSY), the Kerala Agricultural Department offers up to 90% subsidy for installing drip and sprinkler systems for small and marginal farmers. Maximum assistance up to 5 hectares.",
            "benefits": "90% cost subsidy for installing drip, micro-sprinklers, and water saving pipeline arrays.",
            "eligibility": ["Marginal & small farmers in Kerala", "Adequate water source availability"],
            "documents": ["Land possession certificate", "Ration card", "Irrigation plan blueprint"],
            "url": "https://keralaagriculture.gov.in"
        },
        {
            "id": "guide_paddy_blast",
            "category": "pest",
            "name": "Paddy Leaf Blast Disease Manual",
            "content": "Paddy Leaf Blast (Magnaporthe oryzae) symptoms include spindle-shaped lesions on leaves with greyish centers. High humidity and nitrogen overuse speed up spread. Treatment: Spray Pseudomonas fluorescens liquid at 10ml/L or Tricyclazole at 0.6g/L.",
            "benefits": "Disease diagnosis and organic/chemical treatments.",
            "eligibility": ["Rice crops"],
            "documents": ["Leaf image", "Visual inspection report"],
            "url": "https://icar.org.in"
        },
        {
            "id": "guide_fertilizer_npk",
            "category": "fertilizer",
            "name": "NPK Nutrient Management Guide",
            "content": "NPK fertilizers replenish vital soil components. Recommended dosage for Paddy is 90:45:45 kg/hectare. Basal dose needs full P and K and 1/3 N. Remaining N applied during tillering and panicle initiation stages.",
            "benefits": "Optimal fertilization for rice, bananas, and coconut trees.",
            "eligibility": ["All major crops"],
            "documents": ["Soil health card"],
            "url": "https://fao.org/fertilizers"
        }
    ]

    @staticmethod
    def _tokenize(text: str) -> List[str]:
        """Simple tokenizer to split and clean words."""
        cleaned = "".join([c.lower() if c.isalnum() or c.isspace() else " " for c in text])
        return [w for w in cleaned.split() if len(w) > 2]

    @classmethod
    def query(cls, search_query: str, category: Optional[str] = None) -> List[Dict[str, Any]]:
        """Simulates hybrid RAG search scoring documents by term overlap and similarity."""
        query_tokens = cls._tokenize(search_query)
        scored_docs = []

        for doc in cls._documents:
            if category and doc["category"] != category:
                continue
                
            doc_text = f"{doc['name']} {doc['content']} " + " ".join(doc.get("eligibility", []))
            doc_tokens = cls._tokenize(doc_text)
            
            # Simple TF-IDF/Overlap score
            score = 0.0
            for token in query_tokens:
                if token in doc_tokens:
                    # Score booster for title match
                    title_multiplier = 3.0 if token in cls._tokenize(doc["name"]) else 1.0
                    score += title_multiplier * (1.0 / (1.0 + math.log(1.0 + doc_tokens.count(token))))
            
            if score > 0:
                scored_docs.append((score, doc))

        # Sort by relevance score desc
        scored_docs.sort(key=lambda x: x[0], reverse=True)
        return [doc for _, doc in scored_docs]

    @classmethod
    def add_document(cls, doc: Dict[str, Any]):
        """Adds a document dynamically during ingestion workflows."""
        cls._documents.append(doc)
