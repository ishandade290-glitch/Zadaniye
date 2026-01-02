import React from "react";
import { useForm } from "react-hook-form";

export default function Register() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch("password");

  const onSubmit = (data) => {
    console.log("Register data:", data);
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Регистрация</h2>

      <input
        placeholder="Имя"
        {...register("firstName", { required: "Имя обязательно", minLength: { value: 2, message: "Минимум 2 символа" } })}
      />
      {errors.firstName && <p>{errors.firstName.message}</p>}

      <input
        placeholder="Email"
        {...register("email", { required: "Email обязателен", pattern: { value: /\S+@\S+\.\S+/, message: "Неверный email" } })}
      />
      {errors.email && <p>{errors.email.message}</p>}

      <input
        type="password"
        placeholder="Пароль"
        {...register("password", { required: "Пароль обязателен", minLength: { value: 8, message: "Минимум 8 символов" } })}
      />
      {errors.password && <p>{errors.password.message}</p>}

      <input
        type="password"
        placeholder="Подтверждение пароля"
        {...register("confirmPassword", { 
          required: "Подтверждение обязательно", 
          validate: value => value === password || "Пароли не совпадают"
        })}
      />
      {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}

      <button type="submit">Зарегистрироваться</button>
    </form>
  );
}
