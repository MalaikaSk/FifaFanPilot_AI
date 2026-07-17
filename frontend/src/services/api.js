//const API_URL = "http://127.0.0.1:8000";
const API_URL = "https://fifafanpilot-ai-backend.onrender.com";

export async function sendMessage(message, user) {
  const response = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      message,
      user,
    }),
  });

  const data = await response.json();

  return data.response;
}