import os
import json
import re
from typing import List, Dict, Any
from granite_client import generate_granite_response

POLICY_FILE = os.path.join(os.path.dirname(__file__), "..", "knowledge_base", "narmada_policy_docs.json")

class NarmadaRAGPipeline:
    def __init__(self):
        self.documents = []
        self._load_documents()

    def _load_documents(self):
        if os.path.exists(POLICY_FILE):
            with open(POLICY_FILE, "r", encoding="utf-8") as f:
                self.documents = json.load(f)
        else:
            self.documents = []

    def retrieve(self, query: str, top_k: int = 2) -> List[Dict[str, Any]]:
        """
        Retrieves most relevant policy chunks matching the query keywords.
        """
        query_words = set(re.findall(r'\w+', query.lower()))
        scored_docs = []
        
        for doc in self.documents:
            text = (doc["title"] + " " + doc["category"] + " " + doc["content"]).lower()
            doc_words = set(re.findall(r'\w+', text))
            
            # Simple TF-IDF / Jaccard similarity score
            common = query_words.intersection(doc_words)
            score = len(common) / (len(query_words) + 1)
            
            # Boost key policy terms
            if any(term in text for term in ["nwdt", "tail-end", "equity", "warabandi", "cotton", "leakage"]):
                score += 0.5
                
            scored_docs.append((score, doc))
            
        scored_docs.sort(key=lambda x: x[0], reverse=True)
        return [doc for score, doc in scored_docs[:top_k]]

    def answer_query(self, query: str) -> Dict[str, Any]:
        """
        Executes RAG pipeline: Retrieves relevant context & passes to IBM Granite 4-h Small LLM.
        """
        retrieved_docs = self.retrieve(query, top_k=2)
        
        context_str = "\n---\n".join([
            f"Document Title: {d['title']}\nCategory: {d['category']}\nContent: {d['content']}"
            for d in retrieved_docs
        ])
        
        system_prompt = (
            "You are an expert AI Water Resources Assistant for Sardar Sarovar Narmada Nigam Limited (SSNNL). "
            "Use the provided official Narmada Canal Policy and Tribunal guidelines to accurately answer the user's question. "
            "Be clear, authoritative, and highlight equity rights for tail-end farmers."
        )
        
        user_prompt = f"RETRIEVED NARMADA CANAL POLICY CONTEXT:\n{context_str}\n\nUSER QUESTION: {query}"
        
        ai_response = generate_granite_response(user_prompt, system_prompt)
        
        return {
            "query": query,
            "answer": ai_response,
            "sources": [{"title": d["title"], "category": d["category"]} for d in retrieved_docs]
        }

rag_engine = NarmadaRAGPipeline()
