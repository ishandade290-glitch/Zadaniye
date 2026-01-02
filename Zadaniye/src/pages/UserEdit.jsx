import { useParams, useNavigate } from "react-router-dom";
import UserForm from "../components/UserForm";

function UserEdit({ users, setUsers }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = users.find(u => u.id === Number(id));

  const updateUser = (updated) => {
    setUsers(users.map(u => u.id === user.id ? updated : u));
    navigate("/users");
  };

  return user ? <UserForm initialData={user} onSubmit={updateUser} /> : <p>Не найден</p>;
}

export default UserEdit;
