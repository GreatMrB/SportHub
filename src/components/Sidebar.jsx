// src/components/Schedule.jsx
import React from 'react';
import Container from './Container';
import MatchCard from './MatchCard'; // <-- Убедитесь, что этот импорт есть!
import AdBlock from './AdBlock';
// Фейковые данные для расписания
const DUMMY_SCHEDULE = [
  { 
    id: 1, 
    homeTeam: "Метеор:", 
    awayTeam: "Атлант:", 
    score: { home: 0, away: 0 }, 
    time: "20:00", 
    status: "UPCOMING", 
    league: "Футбольная Лига A" 
  },
  { 
    id: 2, 
    homeTeam: "Орлы:", 
    awayTeam: "Барсы:", 
    score: { home:85, away:82 }, 
    time: "4-я Четверть", 
    status: "LIVE", 
    league: "Баскетбол: Плей-офф" 
  },
  { 
    id: 3, 
    homeTeam: "Феникс:", 
    awayTeam: "Стрела:", 
    score: { home:1 ,  away:3 }, 
    time: "FT", 
    status: "FT", 
    league: "Чемпионат по хоккею" 
  },
];

function Schedule() {
  return (
    <Container>
      <h3>🔥 Топовые анонсы</h3>
      <AdBlock/>
      <h2>📅 Расписание и результаты матчей</h2>
      <div className="match-list">
        {/* Здесь мы используем MatchCard: */}
        {DUMMY_SCHEDULE.map(match => (
          <MatchCard
            key={match.id}
            homeTeam={match.homeTeam}
            awayTeam={match.awayTeam}
            score={match.score}
            time={match.time}
            status={match.status}
            league={match.league}
          />
        ))}
      </div>
    </Container>
  );
}

export default Schedule;