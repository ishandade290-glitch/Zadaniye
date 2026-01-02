import { Link } from "react-router-dom";

function Users({ users, setUsers }) {
  const deleteUser = (id) => {
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div>
      <h2>Список пользователей</h2>
      <Link to="/users/new">Добавить пользователя</Link>

      <ul>
        {users.map(u => (
          <li key={u.id}>
            {u.name} {u.secondName} ({u.age})
            {" "}
            <Link to={`/users/${u.id}`}>Просмотр</Link>{" "}
            <Link to={`/users/${u.id}/edit`}>Редактировать</Link>{" "}
            <button onClick={() => deleteUser(u.id)}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Users;
