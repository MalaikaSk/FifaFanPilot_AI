# ⚽ FIFA FanPilot AI

> Your Intelligent Multilingual Stadium Companion powered by AI.

FIFA FanPilot AI is an AI-powered stadium assistant designed to enhance the fan experience during football matches.

Instead of searching maps, asking volunteers, or waiting in queues, fans can simply ask FanPilot AI for instant assistance using text or voice.

---

# 🚀 Features

✅ Ticket Verification

- Login using your FIFA Ticket Number
- Personalized fan profile
- AI automatically understands your seat, gate and stadium

---

✅ Stadium Navigation

Ask questions like:

- Where is my seat?
- Where is the nearest washroom?
- Where is the food court?
- Guide me to Gate A.

---

✅ Food & Beverage Recommendations

Find

- Snack corners
- Coffee shops
- Halal food
- Vegetarian food
- Restaurants
- Drinks

---

✅ Emergency Assistance

Instant help for

- Medical emergencies
- Lost child
- Security issues
- Emergency exits

---

✅ Multilingual AI

Supports multiple languages including:

- English
- Hindi
- Urdu
- Arabic
- and many more

---

✅ Voice Assistant

- 🎤 Voice Input
- 🔊 Voice Output

Hands-free interaction while navigating the stadium.

---

✅ Live Search

Latest

- Match updates
- FIFA news
- Fixtures
- Live information

Powered using Tavily Search.

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- JavaScript
- CSS
- React Icons

---

## Backend

- FastAPI
- Python

---

## AI

- Groq Llama 3.3 70B
- Prompt Engineering
- Intent Routing
- Tavily Search API

---

# 🧠 AI Capabilities

FanPilot AI automatically detects user intent and switches between specialized prompts for:

- Stadium Navigation
- Ticket Assistance
- Food Recommendations
- Emergency Support
- General FIFA Questions

This allows the assistant to provide more accurate and context-aware responses.

---

# 📷 Application Flow

1. Enter FIFA Ticket Number

↓

2. Ticket Verification

↓

3. Personalized Fan Dashboard

↓

4. Launch FanPilot AI

↓

5. Ask Questions using Text or Voice

↓

6. Receive Personalized AI Assistance

---

# 📁 Project Structure

```
FifaFanPilot_AI
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── backend
│   ├── app
│   ├── prompts
│   ├── services
│   └── requirements.txt
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/FifaFanPilot_AI.git

cd FifaFanPilot_AI
```

---

## Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend runs at

```
http://127.0.0.1:8000
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

# 🔑 Environment Variables

Create a `.env` file inside the backend folder.

```
GROQ_API_KEY=YOUR_GROQ_KEY

TAVILY_API_KEY=YOUR_TAVILY_KEY
```

---

# 🎮 Sample Ticket Numbers

Use these demo ticket numbers to explore the application:

```
FIFA1234
FIFA1235
FIFA1236
FIFA1237
FIFA1238
```

---

# 🌟 Future Improvements

- Conversation Memory
- Live Stadium Maps
- QR Ticket Scanner
- Real FIFA API Integration
- Push Notifications
- Indoor Navigation
- AI Match Predictions

---

# 👨‍💻 Developed By

**Malaika Shaikh**

Senior RPA Developer | AI Automation Enthusiast

---

# 📄 License

MIT License

# 📸 Screenshots

## 🔐 Login Screen

![Login Screen](docs/pg1.jpg)

---

## ✅ Ticket Verification

![Ticket Verification](docs/pg2.jpg)

---

## 🤖 FanPilot AI Assistant

![FanPilot AI](docs/pg3.jpg)

## 📸 Tavily API usage (Gets LIVE Updates about FIFA)

![FIFA FanPilot AI](docs/latestNews.jpg)