// src/components/Schedule.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Container from './Container';
import MatchCard from './MatchCard'; 
import DUMMY_SCHEDULE_DATA from '../data/scheduleData';
import { FaRegCalendarAlt , FaArrowLeft} from 'react-icons/fa';
// Фейковые данные для расписания


function Schedule() {
  // 1. Создаем состояние для списка матчей
  const [schedule, setSchedule] = useState([]);
  // 2. Создаем состояние для имитации загрузки
  const [isLoading, setIsLoading] = useState(true);
  const navigate=useNavigate();

  const goBack = () =>{
    navigate(-1);
  };
  // Функция, имитирующая запрос к серверу
  const fetchSchedule = () => {
    // Имитируем задержку сети
    setTimeout(() => {
      // 3. Обновляем состояние расписания
      setSchedule(DUMMY_SCHEDULE_DATA);
      // Завершаем загрузку
      setIsLoading(false);
    }, 1200); // Задержка в 1200 мс
  };

  // 4. Используем useEffect: вызывается один раз после первого рендера
  useEffect(() => {
    fetchSchedule();
  }, []); // Пустой массив зависимостей
  return (
    <Container>
      <button onClick={goBack} className="back-button">
          <FaArrowLeft /> Вернуться
      </button>
      <h2><FaRegCalendarAlt/>  Расписание и результаты матчей</h2>
      
      <div className="match-list">
        {/* Отображение статуса загрузки */}
        {isLoading ? (
          <p>Загрузка расписания матчей...</p>
        ) : (
          // 5. Передаем динамические данные в MatchCard
          schedule.map(match => (
            <MatchCard
              key={match.id}
              homeTeam={match.homeTeam}
              awayTeam={match.awayTeam}
              score={match.score}
              time={match.time}
              status={match.status}
              league={match.league}
            />
          ))
        )}
        
        {/* Сообщение, если после загрузки данных нет */}
        {!isLoading && schedule.length === 0 && (
          <p>На данный момент запланированных матчей нет.</p>
        )}
      </div>
    </Container>
  );
}

export default Schedule;



