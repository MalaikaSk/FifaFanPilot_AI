import {
  FaTicketAlt,
  FaFutbol,
  FaMapMarkerAlt,
  FaDoorOpen,
  FaChair,
  FaRobot,
} from "react-icons/fa";

export default function TicketDetails({ user, onContinue }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(rgba(5,15,35,.75), rgba(5,15,35,.85)), url('/src/assets/stadium.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "620px",
          background: "rgba(255,255,255,.12)",
          backdropFilter: "blur(18px)",
          border: "1px solid rgba(255,255,255,.18)",
          borderRadius: "28px",
          padding: "40px",
          color: "white",
          boxShadow: "0 20px 60px rgba(0,0,0,.35)",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          <div
            style={{
              fontSize: "60px",
            }}
          >
            ✅
          </div>

          <h1
            style={{
              marginTop: "10px",
              marginBottom: "8px",
            }}
          >
            Ticket Verified
          </h1>

          <p
            style={{
              opacity: 0.8,
            }}
          >
            Welcome to FIFA FanPilot AI
          </p>
        </div>

        <div
          style={{
            background: "rgba(255,255,255,.08)",
            borderRadius: "18px",
            padding: "25px",
            marginBottom: "25px",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              marginBottom: "25px",
            }}
          >
            👋 {user.name}
          </h2>

          <Info
            icon={<FaTicketAlt />}
            label="Ticket Number"
            value={user.ticketNumber}
          />

          <Info
            icon={<FaFutbol />}
            label="Match"
            value={user.match}
          />

          <Info
            icon={<FaMapMarkerAlt />}
            label="Stadium"
            value={user.stadium}
          />

          <Info
            icon={<FaDoorOpen />}
            label="Gate"
            value={user.gate}
          />

          <Info
            icon={<FaMapMarkerAlt />}
            label="Section"
            value={user.section}
          />

          <Info
            icon={<FaChair />}
            label="Seat"
            value={`${user.row} / ${user.seat}`}
          />
        </div>

        <div
          style={{
            background: "rgba(255,255,255,.06)",
            borderRadius: "18px",
            padding: "22px",
            marginBottom: "25px",
          }}
        >
          <h3
            style={{
              marginBottom: "15px",
            }}
          >
            🤖 Your AI Match Companion
          </h3>

          <div style={{ lineHeight: 2 }}>
            📍 Stadium Navigation
            <br />
            🍔 Food & Beverage Recommendations
            <br />
            🚨 Emergency Assistance
            <br />
            ⚽ Live Match Information
            <br />
            🎁 Merchandise & Facilities
            <br />
            🌍 Multilingual Voice Assistant
          </div>
        </div>

        <button
          onClick={onContinue}
          style={{
            width: "100%",
            padding: "18px",
            border: "none",
            borderRadius: "40px",
            background: "#2563eb",
            color: "white",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          <FaRobot
            style={{
              marginRight: "10px",
            }}
          />
          Launch FanPilot AI
        </button>
      </div>
    </div>
  );
}

function Info({ icon, label, value }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "18px",
        borderBottom: "1px solid rgba(255,255,255,.08)",
        paddingBottom: "12px",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "10px",
          alignItems: "center",
          opacity: 0.9,
        }}
      >
        {icon}
        <span>{label}</span>
      </div>

      <strong>{value}</strong>
    </div>
  );
}