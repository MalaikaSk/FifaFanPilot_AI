import { useState, useEffect } from "react";
import stadium from "../assets/stadium.jpg";
import { FaTicketAlt } from "react-icons/fa";
import useSpeechRecognition from "../hooks/useSpeechRecognition";
import ticketDatabase from "../data/ticketDatabase";

export default function TicketLogin({ onLogin }) {
  const [ticket, setTicket] = useState("");
  const [error, setError] = useState("");

  const { startListening } = useSpeechRecognition((text) => {
    const cleaned = text
      .toUpperCase()
      .replace("TICKET NUMBER", "")
      .replace("MY TICKET NUMBER IS", "")
      .trim();

    setTicket(cleaned);
    setError("");
  });

  const handleEnter = () => {
    if (!ticket.trim()) {
      setError("Please enter your ticket number.");
      return;
    }

    const user = ticketDatabase.find(
      (t) => t.ticketNumber === ticket.trim().toUpperCase()
    );

    if (!user) {
      setError("❌ Invalid Ticket Number");
      return;
    }

    //localStorage.setItem("fanpilot_user", JSON.stringify(user));

    onLogin(user);
  };

  return (
    <div
      style={{
        backgroundImage: `url(${stadium})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,.60)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "90%",
          maxWidth: "500px",
          background: "rgba(255,255,255,.12)",
          backdropFilter: "blur(18px)",
          border: "1px solid rgba(255,255,255,.18)",
          borderRadius: "28px",
          padding: "45px",
          textAlign: "center",
          color: "white",
        }}
      >
        <FaTicketAlt
          size={58}
          style={{
            color: "#FFD700",
            marginBottom: "18px",
          }}
        />

        <h1 style={{ marginBottom: "12px" }}>
          FIFA FanPilot AI
        </h1>

        <p
          style={{
            opacity: .85,
            marginBottom: "35px",
            lineHeight: 1.8,
          }}
        >
          Enter your Match Ticket Number to unlock your personalized AI
          assistant.
        </p>

        <input
          value={ticket}
          onChange={(e) => {
            setTicket(e.target.value.toUpperCase());
            setError("");
          }}
          placeholder="Enter Ticket Number"
          style={{
            width: "100%",
            padding: "18px",
            borderRadius: "40px",
            border: "1px solid rgba(255,255,255,.20)",
            outline: "none",
            background: "rgba(255,255,255,.12)",
            color: "white",
            fontSize: "17px",
            marginBottom: "10px",
          }}
        />

        <div
          style={{
            fontSize: "13px",
            color: "#bfc9d9",
            marginBottom: "18px",
          }}
        >
          Demo Ticket: FIFA1234
        </div>

        {error && (
          <div
            style={{
              color: "#ff8a8a",
              marginBottom: "15px",
              fontWeight: "600",
            }}
          >
            {error}
          </div>
        )}

        <button
          onClick={startListening}
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "40px",
            border: "none",
            background: "#16a34a",
            color: "white",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            marginBottom: "18px",
          }}
        >
          🎤 Speak Ticket Number
        </button>

        <button
          onClick={handleEnter}
          style={{
            width: "100%",
            padding: "18px",
            borderRadius: "40px",
            border: "none",
            background: "#2563eb",
            color: "white",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Enter Stadium
        </button>

        <p
          style={{
            marginTop: "22px",
            fontSize: "14px",
            opacity: .70,
          }}
        >
          🎫 Your ticket is your identity.
        </p>
      </div>
    </div>
  );
}