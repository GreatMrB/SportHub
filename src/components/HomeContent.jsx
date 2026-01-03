// src/components/HomeContent.jsx (Обновленный с useState и useEffect)
import React, { useState, useEffect,useMemo } from 'react'; // <-- Импортируем хуки
import Container from './Container'; 
import NewsList from './NewsList';
import Sidebar from './Sidebar'; 
import DUMMY_NEWS_DATA from '../data/newsData'; // <-- Импортируем данные
import { FaGlobe, FaRegNewspaper } from 'react-icons/fa'; 

function HomeContent() {
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState('Все');
  const [searchTerm,setSearchTerm]=useState('');

  const categories = ['Все', 'Футбол', 'Баскетбол', 'Формула-1'];

  const handleSearchChange = (event)=>{
    setSearchTerm(event.target.value.toLowerCase());
  }
  
  const filteredAndSearchedNews = useMemo(() => {
    let currentNews = news;

    if (filterCategory !== 'Все') {
      currentNews = currentNews.filter(item => item.category === filterCategory);
    }

    if (searchTerm) {
      currentNews = currentNews.filter(item => 
        item.title.toLowerCase().includes(searchTerm)
      );
    }

    return currentNews;
  }, [news, filterCategory, searchTerm]); // Зависимости

  const fetchNews = () => {
    setTimeout(() => {
      setNews(DUMMY_NEWS_DATA);
      setIsLoading(false);
    }, 1500); 
  };

  useEffect(() => {
    fetchNews();
  }, []); 

  const filteredNews = useMemo(() => {
    if (filterCategory === 'Все') {
      return news;
    }
    return news.filter(item => item.category === filterCategory);
  }, [news, filterCategory]); 

  const handleFilterChange = (category) => {
    setFilterCategory(category);
  };

  return (
    <Container>
      {/* ... заголовки H1, H2, H3 ... */}
      
      <div className="home-grid">
        <div className="main-content">
            <h2><FaGlobe /> Приветствуем на сайте!</h2>
            <h3><FaRegNewspaper /> Свежие новости</h3> 

            {/* 3. Элемент поиска */}
            <div className="search-and-filter-bar">
                <input
                    type="text"
                    placeholder="Поиск по заголовку..."
                    onChange={handleSearchChange}
                    className="search-input"
                />
                
                {/* Элементы управления фильтрацией */}
                <div className="filter-buttons">
                  {categories.map(category => (
                    <button 
                      key={category}
                      onClick={() => handleFilterChange(category)}
                      className={category === filterCategory ? 'active' : ''}
                    >
                      {category}
                    </button>
                  ))}
                </div>
            </div>

            {/* 4. Передаем ОТФИЛЬТРОВАННЫЕ и НАЙДЕННЫЕ данные */}
            {isLoading ? (
              <p>Загрузка свежих новостей...</p>
            ) : (
              filteredAndSearchedNews.length > 0 ? (
                <NewsList newsData={filteredAndSearchedNews} />
              ) : (
                <p>По вашему запросу новости не найдены.</p>
              )
            )}
            
        </div>
        
        <Sidebar />
      </div>
    </Container>
  );
}

export default HomeContent;