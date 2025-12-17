import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, Box, IconButton } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';

import { ThemeProvider, useColorMode } from './context/ThemeContext';
import { TechProvider } from './context/TechContext';
import Notification from './components/Notification';

import Home from './pages/Home';
import Stats from './pages/Stats';
import Settings from './pages/Settings';
import EditTech from './pages/EditTech';

const Navigation = () => {
  const { mode, toggleColorMode } = useColorMode();
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }} component={Link} to="/" style={{ color: 'white', textDecoration: 'none' }}>
          TechTracker
        </Typography>
        <Button color="inherit" component={Link} to="/">Главная</Button>
        <Button color="inherit" component={Link} to="/stats">Статистика</Button>
        <Button color="inherit" component={Link} to="/settings">Настройки</Button>
        <Button color="inherit" component={Link} to="/add">Добавить</Button>
        
        {/* Пр. 26: Переключатель темы */}
        <IconButton sx={{ ml: 1 }} onClick={toggleColorMode} color="inherit">
          {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

// Notification component is provided by ./components/Notification

function App() {
  return (
    <ThemeProvider>
      <TechProvider>
        <BrowserRouter>
          <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navigation />
            <Container sx={{ mt: 4, flexGrow: 1 }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/stats" element={<Stats />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/add" element={<EditTech />} />
                <Route path="/edit/:id" element={<EditTech />} />
              </Routes>
            </Container>
            <Notification />
          </Box>
        </BrowserRouter>
      </TechProvider>
    </ThemeProvider>
  );
}

export default App;