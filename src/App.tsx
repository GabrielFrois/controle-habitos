import { Box, Typography, Container } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { HabitForm } from './components/HabitForm';
import { HabitList } from './components/HabitList';
import { HabitFilter } from './components/HabitFilter';
import { HabitStats } from './components/HabitStats';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#2563eb' },
    secondary: { main: '#7c3aed' },
    background: { default: '#f4f6f8', paper: '#ffffff' },
    success: { main: '#16a34a' },
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", "Segoe UI", sans-serif',
    h4: { fontWeight: 800, letterSpacing: '-0.5px' },
    h6: { fontWeight: 700 },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: { boxShadow: '0 1px 3px rgba(0,0,0,0.08)' },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 10, textTransform: 'none', fontWeight: 600 },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="sm" sx={{ pt: 5, pb: 6 }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h4" color="primary" sx={{ mb: 0.5 }}>
            Meus Hábitos
          </Typography>
        </Box>

        <HabitStats />
        <HabitForm />
        <HabitFilter />
        <HabitList />
      </Container>
    </ThemeProvider>
  );
}

export default App;