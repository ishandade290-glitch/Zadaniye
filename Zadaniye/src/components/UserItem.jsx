function UserItem({ user, onEdit, onDelete }) {
  return (
    <li>
      {user.name} {user.secondName} — {user.age} лет
      <button onClick={() => onEdit(user)}>Редактировать</button>
      <button onClick={() => onDelete(user.id)}>Удалить</button>
    </li>
  );
}

export default UserItem;
