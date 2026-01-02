import { useParams, useNavigate } from "react-router-dom";

function UserDetails({ users, setUsers }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = users.find(u => u.id === Number(id));

  if (!user) return <p>Пользователь не найден</p>;

  const deleteUser = () => {
    setUsers(users.filter(u => u.id !== user.id));
    navigate("/users");
  };

  return (
    <div>
      <h2>{user.name} {user.secondName}</h2>
      <p>Возраст: {user.age}</p>

      <button onClick={() => navigate(`/users/${user.id}/edit`)}>
        Редактировать
      </button>
      <button onClick={deleteUser}>Удалить</button>
      <button onClick={() => navigate("/users")}>Назад</button>
    </div>
  );
}

export default UserDetails;
