import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { TextField, Button, Box, MenuItem, Paper, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { addHabit } from '../features/habitSlice';

const CATEGORIES = ['Saúde', 'Estudo', 'Lazer', 'Geral'];

export const HabitForm = () => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Geral');
  const dispatch = useDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      dispatch(addHabit({ name, category }));
      setName('');
    }
  };

  return (
    <Paper sx={{ p: 2.5, mb: 2.5 }}>
      <Typography variant="subtitle1" fontWeight={700} mb={1.5}>
        Novo Hábito
      </Typography>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}
      >
        <TextField
          label="Nome do hábito"
          variant="outlined"
          size="small"
          fullWidth
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: Beber 2L de água"
        />
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <TextField
            select
            label="Categoria"
            value={category}
            size="small"
            onChange={(e) => setCategory(e.target.value)}
            sx={{ flex: 1 }}
          >
            {CATEGORIES.map(cat => (
              <MenuItem key={cat} value={cat}>{cat}</MenuItem>
            ))}
          </TextField>
          <Button
            type="submit"
            variant="contained"
            startIcon={<AddIcon />}
            sx={{ flex: 1 }}
          >
            Adicionar
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};