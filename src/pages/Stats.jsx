import React from 'react';
import { Box, Typography, Paper, Grid, LinearProgress, Stack } from '@mui/material';
import { useTech } from '../context/TechContext';

const StatRow = ({ label, count, percent, color = 'primary' }) => (
  <Paper sx={{ p: 2 }}>
    <Grid container alignItems="center" spacing={2}>
      <Grid item xs={12} sm={4}>
        <Typography variant="subtitle1">{label}</Typography>
        <Typography variant="h6">{count}</Typography>
      </Grid>
      <Grid item xs={12} sm={8}>
        <Box display="flex" alignItems="center" gap={2}>
          <Box sx={{ flexGrow: 1 }}>
            <LinearProgress variant="determinate" value={percent} color={color} sx={{ height: 12, borderRadius: 2 }} />
          </Box>
          <Box sx={{ minWidth: 48 }}>
            <Typography variant="body2">{percent}%</Typography>
          </Box>
        </Box>
      </Grid>
    </Grid>
  </Paper>
);

const Stats = () => {
  const { technologies } = useTech();

  const total = technologies.length;
  const notStartedCount = technologies.filter(t => t.status === 'not-started').length;
  const inProgressCount = technologies.filter(t => t.status === 'in-progress').length;
  const completedCount = technologies.filter(t => t.status === 'completed').length;

  const toPercent = (n) => (total === 0 ? 0 : Math.round((n / total) * 100));

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Статистика</Typography>

      <Stack spacing={2}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="subtitle2">Всего технологий</Typography>
          <Typography variant="h5">{total}</Typography>
        </Paper>

        <StatRow label="Не начато" count={notStartedCount} percent={toPercent(notStartedCount)} color="error" />
        <StatRow label="В процессе" count={inProgressCount} percent={toPercent(inProgressCount)} color="warning" />
        <StatRow label="Завершено" count={completedCount} percent={toPercent(completedCount)} color="success" />
      </Stack>
    </Box>
  );
};

export default Stats;