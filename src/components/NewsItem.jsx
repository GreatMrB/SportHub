// src/components/NewsItem.jsx
import React from 'react';

function NewsItem({ title, date, text, category }) {
  return (
    <div className="news-item">
      <h3 className="news-category">{category}</h3>
      <h2 className="news-title">{title}</h2>
      <p className="news-date">{date}</p>
      <p className="news-text">{text}</p>
      <a href="#" className="read-more">Читать далее →</a>
    </div>
  );
}

export default NewsItem;