// src/components/NewsList.jsx
import React from 'react';
import NewsItem from './NewsItem'; 

// Временный массив данных
const DUMMY_NEWS = [
  { 
    id: 1, 
    title: "Неожиданная победа аутсайдера", 
    date: "05 Декабря 2025", 
    text: "Команда 'Стрела' одолела чемпиона со счетом 3:1 благодаря хет-трику новичка.", 
    category: "Футбольная Лига: Плей-офф" 
  },
  { 
    id: 2, 
    title: "Травма ведущего игрока", 
    date: "04 Декабря 2025", 
    text: "Защитник 'Барсов' получил травму колена. Ожидается, что он пропустит до двух месяцев.", 
    category: "Баскетбол: Обзор" 
  },
  { 
    id: 3, 
    title: "Итоги сезона", 
    date: "01 Декабря 2025", 
    text: "Пилот команды 'Феникс' завоевал свой третий чемпионский титул подряд.", 
    category: "Формула-1: Аналитика" 
  },
];

function NewsList({newsData}) {
  return (
    <div className="news-list">
      {/* Перебираем массив и создаем NewsItem для каждого элемента */}
      {newsData.map((item) => (
        <NewsItem
          key={item.id}
          title={item.title}
          date={item.date}
          league={item.league}
          category={item.category}
          summary={item.summary}
        />
      ))}
    </div>
  );
}

export default NewsList;