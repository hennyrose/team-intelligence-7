import os
import re
from notion_client import Client
from dotenv import load_dotenv

load_dotenv()

NOTION_API_key = os.getenv("NOTION_API_KEY")
notion = Client(auth=NOTION_API_key)


def _get_text_from_block(block: dict) -> str:
    """Recursively extracts plain text from a Notion block."""
    block_type = block.get("type")
    if not block_type:
        return ""

    rich_text = block.get(block_type, {}).get("rich_text", [])
    text = "".join([item.get("plain_text", "") for item in rich_text])
    return text


def _chunk_text(text: str, max_chunk_size: int = 400, overlap: int = 50) -> list[str]:
    """Splits a long text into smaller chunks based on size and overlap."""
    if not text:
        return []

    # A more robust way to split text is by paragraphs or sentences.
    # This regex splits by newline characters.
    sentences = text.replace('\n', ' ').split('. ')
    chunks = []
    current_chunk = ""

    for sentence in sentences:
        if len(current_chunk) + len(sentence) < max_chunk_size:
            current_chunk += sentence + ". "
        else:
            chunks.append(current_chunk)
            # Create overlap
            words = current_chunk.split()
            overlap_text = " ".join(words[-overlap:])
            current_chunk = overlap_text + " " + sentence + ". "

    if current_chunk:
        chunks.append(current_chunk)

    return chunks


def fetch_and_process_notion_content() -> list[dict]:
    """
    Fetches all pages from Notion, extracts text, chunks it, and prepares it for vectorization.
    """
    print("Searching for Notion pages...")
    # This searches for all pages your integration can access
    response = notion.search(filter={"value": "page", "property": "object"})
    pages = response.get("results", [])

    print(f"Found {len(pages)} pages. Processing content...")
    processed_chunks = []

    for page in pages:
        page_id = page["id"]
        try:
            page_title = page.get("properties", {}).get("title", {}).get("title", [{}])[0].get("plain_text", "Untitled")
        except (IndexError, KeyError):
            page_title = "Untitled"

        page_url = page.get("url", "")
        print(f"  - Processing page: '{page_title}' ({page_id})")

        # Fetch blocks (content) for each page
        blocks_response = notion.blocks.children.list(block_id=page_id)
        blocks = blocks_response.get("results", [])

        full_page_text = "\n".join([_get_text_from_block(block) for block in blocks])

        text_chunks = _chunk_text(full_page_text)
        MIN_CHUNK_LENGTH = 20  # Мінімальна кількість символів у фрагменті

        for i, chunk_text in enumerate(text_chunks):
            # ----> ДОДАЙТЕ ЦЮ ПЕРЕВІРКУ <----
            if len(chunk_text.strip()) < MIN_CHUNK_LENGTH:
                continue  # Пропускаємо занадто короткі або порожні фрагменти

            chunk_id = f"{page_id}-chunk-{i}"
            processed_chunks.append({
                "id": chunk_id,
                "text": chunk_text,
                "metadata": {
                    "source": "notion",
                    "page_id": page_id,
                    "page_title": page_title,
                    "url": page_url,
                    "chunk_number": i
                }
            })

    print(f"Total chunks created: {len(processed_chunks)}")
    return processed_chunks


# --- Add this block to the end of the file for testing ---

if __name__ == "__main__":
    print("Running notion_service.py directly for testing...")
    # Make sure your Notion integration is shared with at least one page!
    all_chunks = fetch_and_process_notion_content()

    if all_chunks:
        print("\n--- Test Result ---")
        print(f"Successfully processed {len(all_chunks)} chunks from Notion.")
        print("Sample Chunk:")
        print(all_chunks[0])
    else:
        print("\n--- Test Result ---")
        print("No content was processed. Reasons could be:")
        print("1. Your Notion integration has not been shared with any pages.")
        print("2. The pages shared are empty or contain no text blocks.")

