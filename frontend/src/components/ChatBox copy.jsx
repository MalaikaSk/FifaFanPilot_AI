import { useState } from "react";
import { sendMessage } from "../services/api";
import { IoSend } from "react-icons/io5";
import { useEffect} from "react";
import useSpeechRecognition from "../hooks/useSpeechRecognition";
import { IoMic } from "react-icons/io5";

export default function ChatBox() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage = message;

    setMessage("");

    const response = await sendMessage(userMessage);

    setReply(response);
  };

  return (
    <div className="chat-card">

      <div className="chat-input-container">

        <input
          className="chat-input"
          type="text"
          placeholder="Ask anything about FIFA..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
        />

        <button className="send-btn" onClick={handleSend}>
          <IoSend size={20} />
        </button>

      </div>

      {reply && (
        <div className="chat-history">

          <div className="ai-message">
            <strong>⚽ FIFA FanPilot AI</strong>

            <p>{reply}</p>

          </div>

        </div>
      )}

    </div>
  );
}