import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, TextField, Button, Typography, Paper } from '@mui/material';
import { useTech } from '../context/TechContext';

const EditTech = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { technologies, updateTechnology, addTechnology } = useTech();
  
  const isNew = !id;
  const [formData, setFormData] = useState({ title: '', description: '', deadline: '', category: '' });
  const [errors, setErrors] = useState({}); // Состояние ошибок

  useEffect(() => {
    if (!isNew) {
        const tech = technologies.find(t => t.id === parseInt(id));
        if (tech) setFormData(tech);
    }
  }, [id, technologies, isNew]);

  // Пр. 25: Валидация в реальном времени
  const validate = (field, value) => {
    let tempErrors = { ...errors };
    
    if (field === 'deadline') {
        const today = new Date();
        today.setHours(0,0,0,0);
        if (value && new Date(value) < today) {
            tempErrors.deadline = 'Дедлайн не может быть в прошлом!';
        } else {
            delete tempErrors.deadline;
        }
    }
    
    if (field === 'title' && value.trim() === '') {
        tempErrors.title = 'Название обязательно';
    } else if (field === 'title') {
        delete tempErrors.title;
    }

    setErrors(tempErrors);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validate(name, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.keys(errors).length > 0) return;

    if (isNew) {
        addTechnology(formData);
    } else {
        updateTechnology(parseInt(id), formData);
    }
    navigate('/');
  };

  return (
    <Paper sx={{ p: 3, maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h5" mb={3}>{isNew ? 'Новая технология' : 'Редактирование'}</Typography>
      <form onSubmit={handleSubmit}>
        <TextField
            fullWidth label="Название" name="title"
            value={formData.title} onChange={handleChange}
            error={!!errors.title} helperText={errors.title}
            margin="normal" required
        />
        <TextField
            fullWidth label="Описание" name="description"
            value={formData.description} onChange={handleChange}
            margin="normal" multiline rows={3}
        />
        <TextField
            fullWidth label="Дедлайн" name="deadline" type="date"
            value={formData.deadline} onChange={handleChange}
            error={!!errors.deadline} helperText={errors.deadline}
            margin="normal" InputLabelProps={{ shrink: true }}
        />
        <Box mt={3}>
            <Button type="submit" variant="contained" disabled={Object.keys(errors).length > 0}>
                Сохранить
            </Button>
            <Button sx={{ ml: 2 }} onClick={() => navigate('/')}>Отмена</Button>
        </Box>
      </form>
    </Paper>
  );
};

export default EditTech;