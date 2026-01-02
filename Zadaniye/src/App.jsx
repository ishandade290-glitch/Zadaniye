import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Subscription from "./pages/Subscription";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Вход</Link> |{" "}
        <Link to="/register">Регистрация</Link> |{" "}
        <Link to="/subscription">Подписка</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/subscription" element={<Subscription />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
