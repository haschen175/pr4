import React from 'react';
import { Grid, Button, Box, Typography, ButtonGroup } from '@mui/material';
import { useTech } from '../context/TechContext';
import TechnologyCard from '../components/TechnologyCard';
import Filters from '../components/Filters';

const Home = () => {
  const { filteredTechnologies, markAllCompleted, resetAll, getRandomTech } = useTech();

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
        <Typography variant="h4">Мои технологии</Typography>
        {/* Быстрые действия (Пр. 20, 22) */}
        <ButtonGroup variant="contained" aria-label="quick actions">
            <Button onClick={markAllCompleted} color="success">Все выполнено</Button>
            <Button onClick={resetAll} color="warning">Сбросить все</Button>
            <Button onClick={getRandomTech} color="info">Случайный выбор</Button>
        </ButtonGroup>
      </Box>

      <Filters />

      <Grid container spacing={3}>
        {filteredTechnologies.map(tech => (
          <Grid item xs={12} sm={6} md={4} key={tech.id}>
            <TechnologyCard tech={tech} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Home;