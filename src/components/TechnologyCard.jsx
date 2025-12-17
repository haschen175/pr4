import React, { useState } from 'react';
import { Card, CardContent, CardActions, Typography, Button, Chip, Box, Collapse, List, ListItem, Link, CircularProgress, Alert } from '@mui/material';
import { useTech } from '../context/TechContext';
import { useNavigate } from 'react-router-dom';

const statusConfig = {
  'completed': { color: 'success', label: 'Завершено' },
  'in-progress': { color: 'warning', label: 'В процессе' },
  'not-started': { color: 'default', label: 'Не начато' }, // Исправлено: 'default' вместо 'error' для Chip
};

const TechnologyCard = ({ tech }) => {
  const { toggleStatus } = useTech();
  const navigate = useNavigate(); // Для перехода к редактированию (Пр. 25)
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [resources, setResources] = useState([]);
  const [loadingResources, setLoadingResources] = useState(false);
  const [resourcesError, setResourcesError] = useState('');

  const fetchResources = async () => {
    setResourcesError('');
    if (resources.length > 0) {
      setResourcesOpen(prev => !prev);
      return;
    }
    setLoadingResources(true);
    try {
      const q = encodeURIComponent(tech.title);
      const res = await fetch(`https://api.github.com/search/repositories?q=${q}&per_page=5`);
      if (!res.ok) throw new Error('Ошибка сети');
      const data = await res.json();
      const items = (data.items || []).map(it => ({ id: it.id, name: it.full_name, url: it.html_url }));
      setResources(items);
      setResourcesOpen(true);
    } catch (err) {
      setResourcesError('Не удалось загрузить ресурсы');
    } finally {
      setLoadingResources(false);
    }
  };

  return (
    <Card sx={{ 
      height: '100%', display: 'flex', flexDirection: 'column',
      transition: 'transform 0.3s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 } // Пр. 20 (CSS)
    }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box display="flex" justifyContent="space-between" alignItems="start" mb={2}>
            <Typography variant="h6" component="div">
            {tech.title}
            </Typography>
            <Chip 
                label={statusConfig[tech.status].label} 
                color={statusConfig[tech.status].color} 
                size="small" 
                variant="outlined" // Пр. 26
            />
        </Box>
        <Typography variant="body2" color="text.secondary" mb={2}>
          {tech.description}
        </Typography>
        {tech.deadline && (
            <Typography variant="caption" color={new Date(tech.deadline) < new Date() ? 'error' : 'textSecondary'}>
                Дедлайн: {tech.deadline}
            </Typography>
        )}
      </CardContent>
      <CardActions>
        <Button size="small" onClick={() => toggleStatus(tech.id)}>
            {tech.status === 'completed' ? 'Сбросить' : 'Следующий статус'}
        </Button>
        <Button size="small" onClick={fetchResources}>
          Ресурсы
        </Button>
        {/* Кнопка для редактирования (Пр. 25) */}
        <Button size="small" color="secondary" onClick={() => navigate(`/edit/${tech.id}`)}>
            Редактировать
        </Button>
      </CardActions>
      <Collapse in={resourcesOpen} timeout="auto" unmountOnExit>
        <Box sx={{ p: 2 }}>
          {loadingResources && <CircularProgress size={20} />}
          {resourcesError && <Alert severity="error">{resourcesError}</Alert>}
          {!loadingResources && resources.length === 0 && !resourcesError && (
            <Typography variant="body2">Нет ресурсов для отображения.</Typography>
          )}
          {resources.length > 0 && (
            <List>
              {resources.map(r => (
                <ListItem key={r.id} sx={{ py: 0 }}>
                  <Link href={r.url} target="_blank" rel="noopener" underline="hover">{r.name}</Link>
                </ListItem>
              ))}
            </List>
          )}
        </Box>
      </Collapse>
    </Card>
  );
};

export default TechnologyCard;