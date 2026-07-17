import Header from "../components/Header";
import "../styles/home.css";
import Hero from "../components/Hero";
import ChatBox from "../components/ChatBox";

import stadium from "../assets/stadium.jpg";

export default function Home({ user }) {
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
          background: "rgba(0,0,0,0.55)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "90%",
          maxWidth: "1100px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "30px",
        }}
      >
        <Header />

        <Hero />

        <div className="chat-card">
          <ChatBox user={user} />
        </div>
      </div>
    </div>
  );
}