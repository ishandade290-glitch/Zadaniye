import { useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";

function App() {
  const [editingUser, setEditingUser] = useState(null);

  return (
    <div>
      <h1>CRUD пользователей (Redux Toolkit)</h1>

      <UserForm
        editingUser={editingUser}
        setEditingUser={setEditingUser}
      />

      <UserList setEditingUser={setEditingUser} />
    </div>
  );
}

export default App;
