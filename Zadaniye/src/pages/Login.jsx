import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log("Login data:", data);
    alert("Успешный вход!");
    navigate("/subscription"); // 🔴 вот здесь происходит переход
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Вход</h2>

      <input
        placeholder="Email"
        {...register("email", {
          required: "Email обязателен",
          pattern: {
            value: /\S+@\S+\.\S+/,
            message: "Неверный формат email"
          }
        })}
      />
      {errors.email && <p>{errors.email.message}</p>}

      <input
        type="password"
        placeholder="Пароль"
        {...register("password", {
          required: "Пароль обязателен",
          minLength: {
            value: 6,
            message: "Минимум 6 символов"
          }
        })}
      />
      {errors.password && <p>{errors.password.message}</p>}

      <button type="submit">Войти</button>
    </form>
  );
}
