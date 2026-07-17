import { useEffect, useRef, useState } from "react";
import { sendMessage } from "../services/api";
import useSpeechRecognition from "../hooks/useSpeechRecognition";
import useSpeechSynthesis from "../hooks/useSpeechSynthesis";

import { IoSend } from "react-icons/io5";
import { FaMicrophone } from "react-icons/fa";

export default function ChatBox({ user }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isVoiceMode, setIsVoiceMode] = useState(false);

  const bottomRef = useRef(null);

  const {
    supported,
    isListening,
    startListening,
    stopListening,
  } = useSpeechRecognition((text) => {
    setMessage(text);
    setIsVoiceMode(true);
  });

  const { speak } = useSpeechSynthesis();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  useEffect(() => {
    if (!supported) {
      console.warn("Speech Recognition not supported.");
    }
  }, [supported]);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage = message;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: userMessage,
      },
    ]);

    setMessage("");

    const response = await sendMessage(userMessage, user);

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        text: response,
      },
    ]);

    if (isVoiceMode) {
      speak(response);
    }

    setIsVoiceMode(false);
  };

  const handleMic = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <div
  className="chat-card"
  style={{
    width: "95%",
    maxWidth: "1050px",
    margin: "0 auto",
  }}
>
      <div className="chat-input-container">
        <input
          className="chat-input"
          type="text"
          placeholder={
            isListening
              ? "🎤 Listening..."
              : `Ask anything about ${user.match}...`
          }
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setIsVoiceMode(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
        />

        <button
          className={`mic-btn ${isListening ? "listening" : ""}`}
          onClick={handleMic}
        >
          <FaMicrophone size={18} />
          {isListening && <span className="record-dot"></span>}
        </button>

        <button className="send-btn" onClick={handleSend}>
          <IoSend size={20} />
        </button>
      </div>

      <div
  className="chat-history"
  style={{
      maxHeight: "600px",
      minHeight: "500px",
      overflowY: "auto",
      marginTop: "20px",
      paddingRight: "10px",
    }}
  >
      
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent:
                msg.role === "user"
                  ? "flex-end"
                  : "flex-start",
              marginBottom: "15px",
            }}
          >
            <div
              style={{
                maxWidth: "80%",
                padding: "14px 18px",
                borderRadius: "18px",
                background:
                  msg.role === "user"
                    ? "#2563eb"
                    : "rgba(255,255,255,.16)",
                color: "white",
                lineHeight: 1.7,
                whiteSpace: "pre-wrap",
              }}
            >
              <strong>
                {msg.role === "user"
                  ? "👤 You"
                  : "⚽ FanPilot AI"}
              </strong>

              <div
                style={{
                  marginTop: "8px",
                }}
              >
                {msg.text}
              </div>
            </div>
          </div>
        ))}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}