import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/store';
import type { Habit } from '../types/habit';
import {
  List, ListItem, ListItemText, Checkbox, IconButton,
  Typography, Button, Paper, Box, Chip, TextField, MenuItem,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';
import ChecklistIcon from '@mui/icons-material/Checklist';
import { toggleHabit, deleteHabit, clearCompleted, editHabit } from '../features/habitSlice';

const CATEGORIES = ['Saúde', 'Estudo', 'Lazer', 'Geral'];

const CATEGORY_COLORS: Record<string, string> = {
  Saúde: '#16a34a',
  Estudo: '#d97706',
  Lazer: '#db2777',
  Geral: '#7c3aed',
};

export const HabitList = () => {
  const { habits, filter } = useSelector((state: RootState) => state.habits);
  const dispatch = useDispatch();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editCategory, setEditCategory] = useState('');

  const filteredHabits = habits.filter((h) =>
    filter === 'Todos' ? true : h.category === filter
  );

  const startEdit = (habit: Habit) => {
    setEditingId(habit.id);
    setEditName(habit.name);
    setEditCategory(habit.category);
  };

  const cancelEdit = () => setEditingId(null);

  const confirmEdit = (habit: Habit) => {
    if (editName.trim()) {
      dispatch(editHabit({ ...habit, name: editName.trim(), category: editCategory }));
    }
    setEditingId(null);
  };

  return (
    <Paper sx={{ p: 2.5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ChecklistIcon sx={{ color: 'primary.main', fontSize: 20 }} />
          <Typography variant="subtitle1" fontWeight={700}>Meus Hábitos</Typography>
        </Box>
        {habits.some(h => h.completed) && (
          <Button
            variant="outlined"
            color="error"
            size="small"
            startIcon={<DeleteSweepIcon />}
            onClick={() => dispatch(clearCompleted())}
            sx={{ borderRadius: 8 }}
          >
            Limpar concluídos
          </Button>
        )}
      </Box>

      {filteredHabits.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography color="text.secondary" variant="body2">
            {habits.length === 0
              ? 'Nenhum hábito cadastrado ainda.'
              : 'Nenhum hábito nessa categoria.'}
          </Typography>
        </Box>
      ) : (
        <List disablePadding>
          {filteredHabits.map((habit) => (
            <ListItem
              key={habit.id}
              disablePadding
              sx={{
                mb: 1,
                borderRadius: 2,
                border: '1.5px solid',
                borderColor: habit.completed ? 'success.light' : 'grey.200',
                backgroundColor: habit.completed ? '#f0fdf4' : 'background.paper',
                transition: 'all 0.2s',
                overflow: 'hidden',
              }}
            >
              {editingId === habit.id ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 1.5, width: '100%', flexWrap: 'wrap' }}>
                  <TextField
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    size="small"
                    label="Nome"
                    sx={{ flex: 2, minWidth: 120 }}
                    autoFocus
                  />
                  <TextField
                    select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                    size="small"
                    label="Categoria"
                    sx={{ flex: 1, minWidth: 100 }}
                  >
                    {CATEGORIES.map(cat => (
                      <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                    ))}
                  </TextField>
                  <IconButton size="small" color="success" onClick={() => confirmEdit(habit)}>
                    <CheckIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" onClick={cancelEdit}>
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Box>
              ) : (
                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', px: 1 }}>
                  <Checkbox
                    checked={habit.completed}
                    onChange={() => dispatch(toggleHabit(habit.id))}
                    sx={{
                      color: 'grey.400',
                      '&.Mui-checked': { color: 'success.main' },
                    }}
                  />
                  <ListItemText
                    primary={
                      <Typography
                        variant="body2"
                        fontWeight={600}
                        sx={{
                          textDecoration: habit.completed ? 'line-through' : 'none',
                          color: habit.completed ? 'text.secondary' : 'text.primary',
                        }}
                      >
                        {habit.name}
                      </Typography>
                    }
                    secondary={
                      <Chip
                        label={habit.category}
                        size="small"
                        sx={{
                          mt: 0.3,
                          height: 18,
                          fontSize: '0.68rem',
                          fontWeight: 600,
                          backgroundColor: `${CATEGORY_COLORS[habit.category] ?? '#888'}22`,
                          color: CATEGORY_COLORS[habit.category] ?? '#888',
                        }}
                      />
                    }
                  />
                  <Box sx={{ display: 'flex', ml: 'auto' }}>
                    <IconButton size="small" onClick={() => startEdit(habit)} sx={{ color: 'primary.main' }}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" onClick={() => dispatch(deleteHabit(habit.id))} sx={{ color: 'error.main' }}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
              )}
            </ListItem>
          ))}
        </List>
      )}
    </Paper>
  );
};