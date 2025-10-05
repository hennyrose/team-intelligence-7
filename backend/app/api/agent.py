from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from ..services import embedding_service, notion_service
from ..core.vector_db import get_pinecone_index

router = APIRouter()


# --- Pydantic Models for a Cleaner API Response ---

class SearchQuery(BaseModel):
    question: str
    top_k: int = 5


class SearchResult(BaseModel):
    page_title: str
    url: str
    text_chunk: str
    score: float


class SearchResponse(BaseModel):
    results: list[SearchResult]


class IngestResponse(BaseModel):
    status: str
    vectors_upserted: int


# --- API Endpoints ---

@router.post("/ingest", response_model=IngestResponse)
async def ingest_data():
    """
    Fetches data from Notion, creates embeddings, and upserts them into Pinecone.
    """
    try:
        pinecone_index = get_pinecone_index()
        if not pinecone_index:
            raise HTTPException(status_code=500, detail="Pinecone index not available.")

        content_chunks = notion_service.fetch_and_process_notion_content()

        if not content_chunks:
            return IngestResponse(status="No new content found to ingest.", vectors_upserted=0)

        vectors_to_upsert = []
        for chunk in content_chunks:
            vector = embedding_service.create_embedding(chunk["text"])

            # CRITICAL FIX: Add the text itself to the metadata for retrieval during search
            metadata = chunk["metadata"]
            metadata["text"] = chunk["text"]

            vectors_to_upsert.append({
                "id": chunk["id"],
                "values": vector,
                "metadata": metadata
            })

        print(f"Upserting {len(vectors_to_upsert)} vectors into Pinecone...")
        pinecone_index.upsert(vectors=vectors_to_upsert)
        print("Upsert complete.")

        return IngestResponse(status="success", vectors_upserted=len(vectors_to_upsert))

    except Exception as e:
        print(f"Ingestion Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/search", response_model=SearchResponse)
async def search(query: SearchQuery):
    """
    Receives a question, searches Pinecone, and returns a clean list of page links and relevant text.
    """
    try:
        pinecone_index = get_pinecone_index()
        if not pinecone_index:
            raise HTTPException(status_code=500, detail="Pinecone index not available.")

        query_vector = embedding_service.create_embedding(query.question)

        query_results = pinecone_index.query(
            vector=query_vector,
            top_k=query.top_k,
            include_metadata=True
        )

        # Process results into a clean list, avoiding duplicate pages
        processed_results = []
        seen_urls = set()
        for match in query_results.get("matches", []):
            metadata = match.get("metadata", {})
            url = metadata.get("url")
            if url and url not in seen_urls:
                processed_results.append(
                    SearchResult(
                        page_title=metadata.get("page_title", "Untitled"),
                        url=url,
                        text_chunk=metadata.get("text", "No text available."),
                        score=match.get("score", 0)
                    )
                )
                seen_urls.add(url)

        return SearchResponse(results=processed_results)

    except Exception as e:
        print(f"Search Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

