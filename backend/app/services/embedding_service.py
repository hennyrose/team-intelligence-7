import os
import openai
from dotenv import load_dotenv

load_dotenv()

# Set the OpenAI API key from environment variables
openai.api_key = os.getenv("OPENAI_API_KEY")
MODEL_NAME = "text-embedding-ada-002"

def create_embedding(text: str) -> list[float]:
    """
    Creates a vector embedding for a given text string using OpenAI's API.

    Args:
        text: The text to be embedded.

    Returns:
        A 1536-dimension vector as a list of floats.
    """
    # Ensure the text is not empty or just whitespace
    if not text or not text.strip():
        # Return a zero vector for empty input
        return [0.0] * 1536

    try:
        # OpenAI's API recommends replacing newlines to avoid issues
        text = text.replace("\n", " ")
        response = openai.embeddings.create(input=[text], model=MODEL_NAME)
        return response.data[0].embedding
    except Exception as e:
        print(f"An error occurred with the OpenAI API: {e}")
        # Return a zero vector in case of an API error
        return [0.0] * 1536

# --- Example for testing ---
if __name__ == "__main__":
    if not openai.api_key:
        print("Error: OPENAI_API_KEY is not set in your .env file.")
    else:
        print("OpenAI API key is configured.")
        test_text = "Це тестове речення для перевірки нової моделі OpenAI."
        vector = create_embedding(test_text)
        print(f"Generated vector for: '{test_text}'")
        print(f"Vector dimensions: {len(vector)}")

