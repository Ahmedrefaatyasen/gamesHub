import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Nav from "./layout/nav";
import SingUp from "./layout/singUp";
import Register from "./layout/register";
import Games from "./layout/games";
import Home from "./layout/home";
import About from "./layout/about";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem("gameshub-auth") === "true",
  );

  const authenticate = () => {
    localStorage.setItem("gameshub-auth", "true");
    setIsAuthenticated(true);
  };

  return (
    <div>
      <Nav />

      <Routes>
        <Route path="/" element={<Home isAuthenticated={isAuthenticated} />} />
        <Route path="/home" element={<Home isAuthenticated={isAuthenticated} />} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Register onAuthenticated={authenticate} />} />
        <Route path="/signup" element={<SingUp onAuthenticated={authenticate} />} />
        <Route
          path="/games"
          element={isAuthenticated ? <Games /> : <Navigate to="/signup" replace />}
        />
      </Routes>
    </div>
  );
}

export default App;
