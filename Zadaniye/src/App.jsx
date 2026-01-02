import { Routes, Route, NavLink } from "react-router-dom";
import { useState } from "react";
import "./App.css";


import Home from "./pages/Home";
import Users from "./pages/Users";
import UserDetails from "./pages/UserDetails";
import UserCreate from "./pages/UserCreate";
import UserEdit from "./pages/UserEdit";
import NotFound from "./pages/NotFound";

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "Иван", secondName: "Иванов", age: 25 }
  ]);

  return (
    <div>
      <nav>
        <NavLink to="/">Главная</NavLink> |{" "}
        <NavLink to="/users">Пользователи</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users users={users} setUsers={setUsers} />} />
        <Route path="/users/new" element={<UserCreate users={users} setUsers={setUsers} />} />
        <Route path="/users/:id" element={<UserDetails users={users} setUsers={setUsers} />} />
        <Route path="/users/:id/edit" element={<UserEdit users={users} setUsers={setUsers} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
