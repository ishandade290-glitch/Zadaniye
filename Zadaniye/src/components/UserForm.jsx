import { useEffect, useState } from "react";

function UserForm({ onSubmit, editingUser }) {
  const [form, setForm] = useState({
    name: "",
    secondName: "",
    age: ""
  });

  useEffect(() => {
    if (editingUser) {
      setForm(editingUser);
    }
  }, [editingUser]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.secondName || !form.age) {
      alert("Заполните все поля");
      return;
    }

    if (isNaN(form.age)) {
      alert("Возраст должен быть числом");
      return;
    }

    onSubmit({ ...form, age: Number(form.age) });
    setForm({ name: "", secondName: "", age: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Имя"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="secondName"
        placeholder="Фамилия"
        value={form.secondName}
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
    </form>
  );
}

export default UserForm;
