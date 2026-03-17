import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import { Box, Paper, Typography, LinearProgress } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';

export const HabitStats = () => {
  const habits = useSelector((state: RootState) => state.habits.habits);

  if (habits.length === 0) return null;

  const total = habits.length;
  const completed = habits.filter(h => h.completed).length;
  const pending = total - completed;
  const progress = Math.round((completed / total) * 100);

  return (
    <Paper sx={{ p: 2.5, mb: 2.5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
          <FormatListBulletedIcon sx={{ color: 'primary.main', fontSize: 18 }} />
          <Typography variant="body2" color="text.secondary">Total</Typography>
          <Typography variant="body2" fontWeight={700}>{total}</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
          <CheckCircleOutlineIcon sx={{ color: 'success.main', fontSize: 18 }} />
          <Typography variant="body2" color="text.secondary">Concluídos</Typography>
          <Typography variant="body2" fontWeight={700} color="success.main">{completed}</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
          <RadioButtonUncheckedIcon sx={{ color: 'warning.main', fontSize: 18 }} />
          <Typography variant="body2" color="text.secondary">Pendentes</Typography>
          <Typography variant="body2" fontWeight={700} color="warning.main">{pending}</Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            flex: 1,
            height: 8,
            borderRadius: 4,
            backgroundColor: '#e2e8f0',
            '& .MuiLinearProgress-bar': {
              backgroundColor: 'primary.main',
              borderRadius: 4,
            },
          }}
        />
        <Typography variant="body2" fontWeight={700} color="primary.main" sx={{ minWidth: 36 }}>
          {progress}%
        </Typography>
      </Box>
    </Paper>
  );
};