// src/components/About.jsx
import React from 'react';
import Container from './Container';
import { useNavigate } from 'react-router-dom';
// Импортируем иконки для визуального акцента
import { FaHeart, FaTrophy, FaEye,FaArrowLeft } from 'react-icons/fa';

function About() {
  const navigate = useNavigate();
  
  const goBack = () => {
    navigate(-1); 
  };
  return (
    <Container>
      <button onClick={goBack} className="back-button">
          <FaArrowLeft /> Вернуться
      </button>
      <h2>🌟 О портале Sport Hub</h2>
      
      <p>
        Sport Hub — это ваш надежный проводник в мире спорта. Мы создали этот портал с единственной целью: 
        предоставлять самую актуальную, быструю и объективную информацию о главных событиях планеты. 
        Наша миссия — сделать просмотр и отслеживание спорта максимально удобным и приятным для вас.
      </p>

      <div className="mission-grid">
        <div className="mission-card">
          <h3><FaTrophy /> Актуальность</h3>
          <p>Мы гордимся тем, что предоставляем результаты и новости в реальном времени. Если матч завершился, вы узнаете об этом первыми.</p>
        </div>
        
        <div className="mission-card">
          <h3><FaEye /> Объективность</h3>
          <p>Мы стремимся к непредвзятому освещению всех лиг и видов спорта, предоставляя вам чистые факты и проверенную аналитику.</p>
        </div>
        
        <div className="mission-card">
          <h3><FaHeart /> Сообщество</h3>
          <p>Sport Hub создан фанатами для фанатов. Наша цель — объединить всех любителей спорта в одном удобном и современном пространстве.</p>
        </div>
      </div>
      
      <h3>Наша команда</h3>
      <p>
        Над порталом работают разработчики и спортивные журналисты, которые верят в силу чистого спорта и современных технологий.
        Спасибо, что являетесь частью нашего сообщества!
      </p>
    </Container>
  );
}

export default About;