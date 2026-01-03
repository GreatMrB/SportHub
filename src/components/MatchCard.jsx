// src/components/MatchCard.jsx (Обновленный)
import React from 'react';
// Импортируем иконки для футбола, баскетбола и хоккея
import { FaFutbol, FaBaseballBall, FaHockeyPuck } from 'react-icons/fa';

// Функция для выбора иконки в зависимости от лиги
const getLeagueIcon = (league) => {
  if (league.includes('Футбол')) return <FaFutbol/>;
  if (league.includes('Баскетбол')) return <FaBaseballBall/>;
  if (league.includes('Хоккей')) return <FaHockeyPuck/>;
  return null;
};

function MatchCard({ homeTeam, awayTeam, score, time, status, league }) {
  let statusText = status === 'LIVE' ? 'В ЭФИРЕ' : status === 'FT' ? 'ЗАВЕРШЕН' : 'СЕГОДНЯ';
  let statusClass = status === 'LIVE' ? 'live' : status === 'FT' ? 'finished' : 'upcoming';
  
  const icon = getLeagueIcon(league);

  return (
    <div className={`match-card ${statusClass}`}>
      <div className="match-info">
        <span className="match-league">
            {icon} {league} {/* Отображаем иконку лиги */}
        </span>
        <span className={`match-status ${statusClass}`}>{statusText}</span>
      </div>
      
      {/* ... остальная часть кода ... */}
      
      <div className="team-score home-team">
        <span className="team-name">{homeTeam}</span>
        <span className="team-score-value">{status !== 'UPCOMING' ? score.home : '-'}</span>
      </div>
      
      <div className="team-score away-team">
        <span className="team-name">{awayTeam}</span>
        <span className="team-score-value">{status !== 'UPCOMING' ? score.away : '-'}</span>
      </div>
      
      <div className="match-time">
        {time}
      </div>
    </div>
  );
}

export default MatchCard;