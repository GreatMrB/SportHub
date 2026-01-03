// src/components/Navbar.jsx (Обновленный)
import React from 'react';
import { Link } from 'react-router-dom';

// !!! ИМПОРТ ИКОНОК ИЗ REACT-ICONS !!!
import { FaHome, FaRegNewspaper, FaRegCalendarAlt, FaTrophy, FaInfoCircle } from 'react-icons/fa';

function Navbar() {
  const navItems = [
    // Добавляем иконки к объектам
    { name: 'Главная', path: '/', icon: <FaHome /> },
    { name: 'Новости', path: '/', icon: <FaRegNewspaper /> },
    { name: 'Расписание', path: '/schedule', icon: <FaRegCalendarAlt /> },
    { name: 'Результаты', path: '/results', icon: <FaTrophy /> },
    { name: 'О нас', path: '/about', icon: <FaInfoCircle /> },
  ];
  
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">Sport Hub</Link>
      </div>
      <ul className="nav-links">
        {navItems.map((item, index) => (
          <li key={index} className="nav-item">
            <Link to={item.path}>
              {/* Используем иконку и текст */}
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;