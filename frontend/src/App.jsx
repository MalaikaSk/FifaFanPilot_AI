import { useState } from "react";

import TicketLogin from "./pages/TicketLogin";
import TicketDetails from "./pages/TicketDetails";
import Home from "./pages/Home";

function App() {
  const [user, setUser] = useState(null);

  const [page, setPage] = useState("login");
  // login -> details -> ai

  const handleLogin = (userData) => {
    setUser(userData);
    setPage("details");
  };

  const launchAI = () => {
    setPage("ai");
  };

  if (page === "login") {
    return <TicketLogin onLogin={handleLogin} />;
  }

  if (page === "details") {
    return (
      <TicketDetails
        user={user}
        onContinue={launchAI}
      />
    );
  }

  return <Home user={user} />;
}

export default App;