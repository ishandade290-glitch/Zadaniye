import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addUser, updateUser } from "../store/usersSlice";

function UserForm({ editingUser, setEditingUser }) {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    age: ""
  });

  useEffect(() => {
    if (editingUser) {
      setForm({
        firstName: editingUser.firstName,
        lastName: editingUser.lastName,
        age: String(editingUser.age) 
      });
    }
  }, [editingUser]);
  

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const ageNumber = Number(form.age);
  
    if (!form.firstName.trim()) return false;
    if (!form.lastName.trim()) return false;
    if (form.age === "") return false;
    if (isNaN(ageNumber)) return false;
    if (ageNumber < 0 || ageNumber > 120) return false;
  
    return true;
  };
  

  const handleSubmit = e => {
    e.preventDefault();

    if (!validate()) {
      alert("Ошибка валидации");
      return;
    }

    if (editingUser) {
      dispatch(updateUser({
        id: editingUser.id,
        ...form,
        age: Number(form.age)
      }));
      setEditingUser(null);
    } else {
      dispatch(addUser({
        firstName: form.firstName,
        lastName: form.lastName,
        age: Number(form.age)
      }));
    }

    setForm({ firstName: "", lastName: "", age: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="firstName"
        placeholder="Имя"
        value={form.firstName}
        onChange={handleChange}
      />
      <input
        name="lastName"
        placeholder="Фамилия"
        value={form.lastName}
        onChange={handleChange}
      />
      <input
        name="age"
        placeholder="Возраст"
        value={form.age}
        onChange={handleChange}
      />

      <button type="submit">
        {editingUser ? "Сохранить" : "Добавить пользователя"}
      </button>

      {editingUser && (
        <button type="button" onClick={() => setEditingUser(null)}>
          Отмена
        </button>
      )}
    </form>
  );
}

export default UserForm;
