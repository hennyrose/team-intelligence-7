from pinecone import Pinecone
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

PINECONE_API_KEY = os.getenv("PINECONE_API_KEY")
INDEX_NAME = "vibecoding-hackathon"

# Global variable to hold the Pinecone client and index instances
pc = None
pinecone_index = None


def get_pinecone_index():
    """
    Initializes and returns the Pinecone index object using the new Pinecone v3 client.
    Uses global variables to avoid re-initializing on every call.
    """
    global pc, pinecone_index

    # Initialize the main Pinecone client if it hasn't been already
    if pc is None:
        try:
            print("Initializing Pinecone client...")
            pc = Pinecone(api_key=PINECONE_API_KEY)
            print("Pinecone client initialized successfully.")
        except Exception as e:
            print(f"Failed to initialize Pinecone client: {e}")
            return None

    # Get the index object if it hasn't been already
    if pinecone_index is None:
        try:
            print(f"Getting index '{INDEX_NAME}'...")
            if not pc.describe_index(INDEX_NAME):
                raise NameError(f"Pinecone index '{INDEX_NAME}' does not exist.")

            pinecone_index = pc.Index(INDEX_NAME)
            print("Successfully retrieved Pinecone index.")
        except Exception as e:
            print(f"Failed to get Pinecone index: {e}")
            return None

    return pinecone_index


# --- Add this block to the end of the file for testing ---

if __name__ == "__main__":
    print("Running vector_db.py directly for testing...")
    index = get_pinecone_index()

    if index:
        print("\n--- Test Result ---")
        print("Successfully obtained Pinecone index object.")
        # You can even get stats to be sure
        stats = index.describe_index_stats()
        print("Index Stats:", stats)
    else:
        print("\n--- Test Result ---")
        print("Failed to obtain Pinecone index object. Check credentials and index name.")

