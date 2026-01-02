import { useDispatch, useSelector } from "react-redux";
import { deleteUser } from "../store/usersSlice";

function UserList({ setEditingUser }) {
  const users = useSelector(state => state.users.items);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Всего пользователей: {users.length}</h3>

      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.firstName} {user.lastName}, {user.age} лет
            <button onClick={() => setEditingUser(user)}>
              Редактировать
            </button>
            <button onClick={() => dispatch(deleteUser(user.id))}>
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
