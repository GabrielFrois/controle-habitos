import { useDispatch, useSelector } from 'react-redux';
import { Box, Chip, Typography, Paper } from '@mui/material';
import { setFilter } from '../features/habitSlice';
import type { RootState } from '../store/store';

const CATEGORIES = ['Todos', 'Saúde', 'Estudo', 'Lazer', 'Geral'];

const CATEGORY_COLORS: Record<string, string> = {
  Todos: '#2563eb',
  Saúde: '#16a34a',
  Estudo: '#d97706',
  Lazer: '#db2777',
  Geral: '#7c3aed',
};

export const HabitFilter = () => {
  const dispatch = useDispatch();
  const currentFilter = useSelector((state: RootState) => state.habits.filter);

  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Typography variant="subtitle2" color="text.secondary" mb={1}>
        Filtrar por categoria
      </Typography>
      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        {CATEGORIES.map((cat) => {
          const active = currentFilter === cat;
          const color = CATEGORY_COLORS[cat];
          return (
            <Chip
              key={cat}
              label={cat}
              onClick={() => dispatch(setFilter(cat))}
              sx={{
                fontWeight: 600,
                fontSize: '0.78rem',
                backgroundColor: active ? color : `${color}18`,
                color: active ? '#fff' : color,
                border: `1.5px solid ${color}`,
                transition: 'all 0.2s',
                '&:hover': {
                  backgroundColor: active ? color : `${color}30`,
                },
              }}
            />
          );
        })}
      </Box>
    </Paper>
  );
};