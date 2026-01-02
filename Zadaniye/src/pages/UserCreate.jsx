import { useNavigate } from "react-router-dom";
import UserForm from "../components/UserForm";

function UserCreate({ users, setUsers }) {
  const navigate = useNavigate();

  const createUser = (user) => {
    setUsers([...users, { ...user, id: Date.now() }]);
    navigate("/users");
  };

  return <UserForm initialData={{ name: "", secondName: "", age: "" }} onSubmit={createUser} />;
}

export default UserCreate;
