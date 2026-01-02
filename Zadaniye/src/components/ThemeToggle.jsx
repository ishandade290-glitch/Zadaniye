import { useState, useEffect } from 'react';
import "../static/css/ThemeToggle.css";


function ThemeToggle() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className={`app ${theme}`}>
      <h1>Тема: {theme === 'light' ? 'Светлая' : 'Тёмная'}</h1>
      <button onClick={toggleTheme}>
        Переключить тему
      </button>
    </div>
  );
}

export default ThemeToggle;
