export default function Header() {
  return (
    <div
      style={{
        color: "white",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "55px",
          marginBottom: "10px",
        }}
      >
        ⚽ FIFA FanPilot AI
      </h1>

      <p
        style={{
          fontSize: "22px",
          opacity: 0.9,
          marginBottom: "25px",
        }}
      >
        Your intelligent multilingual stadium companion.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "15px",
          flexWrap: "wrap",

          fontSize: "20px",
        }}
      >
        <span>🌍 Speak in multiple Languages across the globe</span>

        <span>•</span>

        <span>🎤 Voice Enabled</span>

        <span>•</span>

        <span>🏟 Built for Every FIFA Fan</span>
      </div>
    </div>
  );
}