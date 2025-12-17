import React from 'react';
import { Paper, InputBase, Box, Typography } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useTech } from '../context/TechContext';

const Search = () => {
  const { searchQuery, handleSearchChange, filteredTechnologies } = useTech();

  return (
    <Box display="flex" alignItems="center" sx={{ border: '1px solid #ccc', borderRadius: 1, px: 2, mb: 2 }}>
      <SearchIcon sx={{ color: 'action.active', mr: 1 }} />
      <InputBase
        placeholder="Поиск технологий (debounce)..."
        value={searchQuery}
        onChange={handleSearchChange}
        fullWidth
      />
      <Typography variant="caption" sx={{ whiteSpace: 'nowrap' }}>
        Найдено: {filteredTechnologies.length}
      </Typography>
    </Box>
  );
};

export default Search;
