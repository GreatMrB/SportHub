// Имитация данных, которые приходят с сервера
const DUMMY_SCHEDULE_DATA = [
  {
    id: 1,
    homeTeam: "Метеор",
    awayTeam: "Атлант",
    score: { home: 0, away: 0 },
    time: "20:00",
    status: "UPCOMING",
    league: "Футбольная Лига A",
  },
  {
    id: 2,
    homeTeam: "Орлы",
    awayTeam: "Барсы",
    score: { home: 85, away: 82 },
    time: "4-я Четверть",
    status: "LIVE",
    league: "Баскетбол: Плей-офф",
  },
  {
    id: 3,
    homeTeam: "Феникс",
    awayTeam: "Стрела",
    score: { home: 1, away: 3 },
    time: "FT",
    status: "FT",
    league: "Чемпионат по хоккею",
  },
  // Добавим еще один матч для примера
  {
    id: 4,
    homeTeam: "Спартак",
    awayTeam: "Динамо",
    score: { home: 0, away: 0 },
    time: "Завтра 18:00",
    status: "UPCOMING",
    league: "Футбольная Лига A",
  },
];

export default DUMMY_SCHEDULE_DATA;
