from tavily import TavilyClient
import os
from dotenv import load_dotenv

load_dotenv()

client = TavilyClient(api_key=os.getenv("TAVILY_API_KEY"))


def web_search(query: str) -> str:
    """
    Searches the web and returns summarized results.
    """

    try:
        result = client.search(
            query=query,
            search_depth="advanced",
            max_results=5
        )

        answer = ""

        for item in result["results"]:
            answer += (
                f"Title: {item['title']}\n"
                f"Content: {item['content']}\n\n"
            )

        return answer

    except Exception as e:
        return f"Search Error: {str(e)}"