import { useEffect, useState } from "react";
import UserList from "./components/UserList";
import UserForm from "./components/UserForm";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser
} from "./api/usersApi";

function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  const loadUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleCreateOrUpdate = async (user) => {
    if (editingUser) {
      await updateUser(editingUser.id, user);
      setEditingUser(null);
    } else {
      await createUser(user);
    }
    loadUsers();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Удалить пользователя?")) {
      await deleteUser(id);
      loadUsers();
    }
  };

  return (
    <div>
      <h1>CRUD пользователей</h1>

      <UserForm
        onSubmit={handleCreateOrUpdate}
        editingUser={editingUser}
      />

      <UserList
        users={users}
        onEdit={setEditingUser}
        onDelete={handleDelete}
      />
    </div>
  );
}
// json-server --port 3001 db.json  seydip zapustit etmeli
export default App;
