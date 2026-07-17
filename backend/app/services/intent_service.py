LIVE_KEYWORDS = [
    "today",
    "tomorrow",
    "yesterday",
    "next match",
    "match",
    "matches",
    "fixture",
    "fixtures",
    "schedule",
    "score",
    "scores",
    "standings",
    "table",
    "ranking",
    "latest",
    "news",
    "weather",
    "traffic",
    "parking",
    "ticket",
    "tickets",
    "live",
    "kickoff",
    "kick-off",
    "venue",
]


def requires_live_search(user_message: str) -> bool:
    """
    Returns True if the user's question needs live/current information.
    """

    message = user_message.lower()

    return any(keyword in message for keyword in LIVE_KEYWORDS)