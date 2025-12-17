import React from 'react';
import { Box, Button, Typography, Paper, Divider } from '@mui/material';
import { useTech } from '../context/TechContext';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const Settings = () => {
  const { technologies, importData } = useTech();

  // Пр. 22: Экспорт
  const handleExport = () => {
    const jsonString = JSON.stringify(technologies, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const href = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = href;
    link.download = `tech_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Пр. 25: Импорт
  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const parsed = JSON.parse(event.target.result);
            importData(parsed);
        } catch (error) {
            alert('Ошибка чтения файла');
        }
    };
    reader.readAsText(file);
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Настройки</Typography>
      
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>Управление данными</Typography>
        <Divider sx={{ mb: 2 }} />
        
        <Box display="flex" gap={2}>
            <Button 
                variant="outlined" 
                startIcon={<CloudDownloadIcon />} 
                onClick={handleExport}
            >
                Экспорт JSON
            </Button>

            <Button
                variant="outlined"
                component="label"
                startIcon={<CloudUploadIcon />}
            >
                Импорт JSON
                <input type="file" hidden accept=".json" onChange={handleImport} />
            </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default Settings;