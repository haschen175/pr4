import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import debounce from 'lodash.debounce';

const TechContext = createContext();

export const useTech = () => useContext(TechContext);

const INITIAL_DATA = [
  { id: 1, title: 'React Components', description: 'Базовые компоненты', status: 'completed', category: 'frontend', deadline: '' },
  { id: 2, title: 'MUI Library', description: 'Компоненты Material UI', status: 'in-progress', category: 'ui-library', deadline: '2025-01-01' },
  { id: 3, title: 'React Router', description: 'Навигация в SPA', status: 'not-started', category: 'frontend', deadline: '' },
];

export const TechProvider = ({ children }) => {
  // Пр. 22: Загрузка/Сохранение в LocalStorage
  const [technologies, setTechnologies] = useState(() => {
    const saved = localStorage.getItem('tech-tracker-data');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  const [searchQuery, setSearchQuery] = useState(''); // Пр. 21
  const [debouncedSearch, setDebouncedSearch] = useState(''); // Пр. 24
  const [filter, setFilter] = useState('all'); // Пр. 20
  const [notification, setNotification] = useState({ open: false, message: '', severity: 'info' }); // Пр. 26

  useEffect(() => {
    localStorage.setItem('tech-tracker-data', JSON.stringify(technologies));
  }, [technologies]);

  // Пр. 24: Debounce поиска
  const handleSearchDebounce = useCallback(
    debounce((value) => setDebouncedSearch(value), 500),
    []
  );

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    handleSearchDebounce(e.target.value);
  };

  // Actions
  const showNotification = (message, severity = 'success') => {
    setNotification({ open: true, message, severity });
  };

  const closeNotification = () => setNotification({ ...notification, open: false });

  const addTechnology = (tech) => {
    setTechnologies([...technologies, { ...tech, id: Date.now(), status: 'not-started' }]);
    showNotification('Технология добавлена!');
  };

  const updateTechnology = (id, updatedFields) => {
    setTechnologies(prev => prev.map(t => t.id === id ? { ...t, ...updatedFields } : t));
  };

  // Пр. 20: Циклическое переключение статуса
  const toggleStatus = (id) => {
    const statusCycle = { 'not-started': 'in-progress', 'in-progress': 'completed', 'completed': 'not-started' };
    setTechnologies(prev => prev.map(t => 
      t.id === id ? { ...t, status: statusCycle[t.status] } : t
    ));
  };

  // Пр. 20: Быстрые действия
  const markAllCompleted = () => {
    setTechnologies(prev => prev.map(t => ({ ...t, status: 'completed' })));
    showNotification('Все технологии отмечены как выполненные');
  };

  const resetAll = () => {
    setTechnologies(prev => prev.map(t => ({ ...t, status: 'not-started' })));
    showNotification('Статусы сброшены', 'warning');
  };

  // Пр. 20: Случайный выбор (только из not-started)
  const getRandomTech = () => {
    const available = technologies.filter(t => t.status === 'not-started');
    if (available.length === 0) {
      showNotification('Нет доступных технологий для начала!', 'warning');
      return null;
    }
    const random = available[Math.floor(Math.random() * available.length)];
    showNotification(`Рекомендуем: ${random.title}`, 'info');
    return random;
  };

  // Пр. 22/25: Импорт/Экспорт
  const importData = (data) => {
    try {
        if(Array.isArray(data)) {
            setTechnologies(data);
            showNotification(`Импортировано ${data.length} технологий`);
        }
    } catch (e) {
        showNotification('Ошибка импорта', 'error');
    }
  };

  // Фильтрация (Пр. 20, 21, 24)
  const filteredTechnologies = technologies.filter(tech => {
    const matchesFilter = filter === 'all' || tech.status === filter;
    const matchesSearch = tech.title.toLowerCase().includes(debouncedSearch.toLowerCase()) || 
                          tech.description.toLowerCase().includes(debouncedSearch.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <TechContext.Provider value={{
      technologies, filteredTechnologies, 
      addTechnology, updateTechnology, toggleStatus,
      markAllCompleted, resetAll, getRandomTech, importData,
      filter, setFilter,
      searchQuery, handleSearchChange,
      notification, closeNotification, showNotification
    }}>
      {children}
    </TechContext.Provider>
  );
};