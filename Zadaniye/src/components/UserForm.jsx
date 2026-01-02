import { useState } from "react";

function UserForm({ initialData, onSubmit }) {
  const [form, setForm] = useState(initialData);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.secondName || !form.age) {
      alert("Заполните все поля");
      return;
    }
    onSubmit({ ...form, age: Number(form.age) });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Имя" value={form.name} onChange={handleChange} />
      <input name="secondName" placeholder="Фамилия" value={form.secondName} onChange={handleChange} />
      <input name="age" placeholder="Возраст" value={form.age} onChange={handleChange} />
      <button type="submit">Сохранить</button>
    </form>
  );
}

export default UserForm;
