from groq import Groq

from app.config import settings
from app.prompts.system_prompt import SYSTEM_PROMPT
from app.prompts.emergency_system_prompt import EMERGENCY_SYSTEM_PROMPT
from app.prompts.navigation_system_prompt import NAVIGATION_SYSTEM_PROMPT
from app.prompts.ticket_system_prompt import TICKET_SYSTEM_PROMPT
from app.prompts.food_system_prompt import FOOD_SYSTEM_PROMPT

from app.services.intent_service import requires_live_search
from app.services.search_service import web_search

client = Groq(api_key=settings.GROQ_API_KEY)


# -----------------------------------
# Intent Keywords
# -----------------------------------

emergency_keywords = [
    "emergency", "help", "medical", "doctor", "hospital", "ambulance",
    "injured", "injury", "bleeding", "fire", "smoke", "fight",
    "security", "panic", "evacuate", "evacuation", "exit",
    "lost child", "missing child", "collapsed", "fainted",
    "unconscious", "heart attack", "accident", "danger", "police",
    "attack", "robbery", "theft", "stolen", "hurt"
]

navigation_keywords = [
    "where", "navigate", "navigation", "direction", "directions",
    "guide", "gate", "section", "seat", "block", "row",
    "stand", "parking", "washroom", "toilet", "restroom",
    "food court", "medical bay", "merchandise", "vip",
    "entry", "entrance", "exit", "stairs", "lift",
    "elevator", "wheelchair", "accessible", "prayer room",
    "charging station", "lost and found", "way", "reach"
]

ticket_keywords = [
    "ticket", "tickets", "qr", "qr code", "barcode",
    "seat number", "row", "block", "section",
    "gate", "entry pass", "digital ticket",
    "match ticket", "scan ticket", "booking",
    "reservation", "pass", "validate", "booking id"
]

food_keywords = [
    "food", "hungry", "eat", "restaurant", "burger",
    "pizza", "coffee", "tea", "drink", "water",
    "biryani", "snacks", "ice cream", "dessert",
    "vegan", "vegetarian", "halal", "gluten",
    "canteen", "menu", "fries", "sandwich"
]


class GroqService:

    @staticmethod
    def ask(message: str, user):

        # -----------------------------------
        # Select System Prompt
        # -----------------------------------

        system_prompt = SYSTEM_PROMPT

        lower_message = message.lower()

        if any(word in lower_message for word in emergency_keywords):
            system_prompt = EMERGENCY_SYSTEM_PROMPT

        elif any(word in lower_message for word in navigation_keywords):
            system_prompt = NAVIGATION_SYSTEM_PROMPT

        elif any(word in lower_message for word in ticket_keywords):
            system_prompt = TICKET_SYSTEM_PROMPT

        elif any(word in lower_message for word in food_keywords):
            system_prompt = FOOD_SYSTEM_PROMPT

        # -----------------------------------
        # Decide if Live Search is Needed
        # -----------------------------------

        if requires_live_search(message):

            live_data = web_search(message)

            user_prompt = f"""
User Question:
{message}

Live Search Results:
{live_data}

Answer ONLY using the live search results above.
If multiple results exist, summarize them clearly.
Do not say your knowledge is outdated.
Do not mention training data.
"""

        else:
            
            user_prompt = f"""
Current Fan Information

Name: {user.name}

Ticket Number: {user.ticketNumber}

Match: {user.match}

Stadium: {user.stadium}

Gate: {user.gate}

Section: {user.section}

Row: {user.row}

Seat: {user.seat}

----------------------------------

User Question:

{message}

Important:
Never ask again for ticket details, gate, section or seat.
You already know them.
Always personalize your response using the ticket information above.
"""

            #user_prompt = message

        completion = client.chat.completions.create(

            model="llama-3.3-70b-versatile",

            temperature=0.3,

            messages=[
                {
                    "role": "system",
                    "content": system_prompt
                },
                {
                    "role": "user",
                    "content": user_prompt
                }
            ]

        )

        return completion.choices[0].message.content