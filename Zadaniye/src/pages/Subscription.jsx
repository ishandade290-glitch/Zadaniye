import React from "react";
import { useForm } from "react-hook-form";

export default function Subscription() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log("Subscription data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Выберите подписку</h2>

      <label>
        <input type="radio" value="Free" {...register("subscription", { required: "Выберите подписку" })} />
        Бесплатная
      </label>

      <label>
        <input type="radio" value="Premium" {...register("subscription", { required: "Выберите подписку" })} />
        Премиум
      </label>

      <label>
        <input type="radio" value="Pro" {...register("subscription", { required: "Выберите подписку" })} />
        Про
      </label>

      <label>
        <input type="checkbox" {...register("agree", { required: "Необходимо согласие" })} />
        Согласен с условиями
      </label>
      {errors.agree && <p>{errors.agree.message}</p>}

      <button type="submit">Отправить</button>
    </form>
  );
}
