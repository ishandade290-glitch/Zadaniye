import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>CRUD пользователей</h1>
      <p>Приложение для управления пользователями</p>
      <Link to="/users">Перейти к списку пользователей</Link>
    </div>
  );
}

export default Home;
