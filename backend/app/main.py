from fastapi import FastAPI
from .core import vector_db
from .api import agent  # Import the agent router

# Initialize the FastAPI app
app = FastAPI(
    title="Team Intelligence Agent API",
    description="Backend service for the Vibecoding Hackathon 2025 Team Intelligence Agent.",
    version="0.1.0"
)

# Tell the main app to use the API endpoints from agent.py
# All endpoints in agent.py will now be available under the /api/v1 prefix
app.include_router(agent.router, prefix="/api/v1", tags=["Team Agent"])


@app.get("/", tags=["Health Check"])
async def read_root():
    """
    Root endpoint to check if the API and Pinecone connection are running.
    """
    try:
        index = vector_db.get_pinecone_index()
        if not index:
            raise ConnectionError("Pinecone index could not be initialized.")

        stats = index.describe_index_stats()
        return {
            "status": "ok",
            "pinecone_status": "connected",
            "vector_count": stats.get('total_vector_count', 0),
        }
    except Exception as e:
        return {
            "status": "error",
            "pinecone_status": f"Connection failed: {e}"
        }