import React from 'react';
import { Paper, Tabs, Tab, Box } from '@mui/material';
import { useTech } from '../context/TechContext';
import Search from './Search';

const Filters = () => {
  const { filter, setFilter, searchQuery, handleSearchChange, filteredTechnologies } = useTech();

  return (
    <Paper sx={{ p: 2, mb: 3 }}>
        {/* Компонент поиска */}
        <Search />

        {/* Фильтры (Пр. 20) */}
        <Tabs 
            value={filter} 
            onChange={(e, val) => setFilter(val)} 
            indicatorColor="primary" 
            textColor="primary"
            variant="scrollable"
        >
            <Tab label="Все" value="all" />
            <Tab label="Не начато" value="not-started" />
            <Tab label="В процессе" value="in-progress" />
            <Tab label="Завершено" value="completed" />
        </Tabs>
    </Paper>
  );
};

export default Filters;