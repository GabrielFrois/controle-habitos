import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Habit, HabitState } from '../types/habit';

const initialState: HabitState = {
  habits: [],
  filter: 'Todos',
};

const habitSlice = createSlice({
  name: 'habits',
  initialState,
  reducers: {
    addHabit: (state, action: PayloadAction<{ name: string; category: string }>) => {
      const newHabit: Habit = {
        id: crypto.randomUUID(),
        name: action.payload.name,
        category: action.payload.category,
        completed: false,
      };
      state.habits.push(newHabit);
    },
    toggleHabit: (state, action: PayloadAction<string>) => {
      const habit = state.habits.find(h => h.id === action.payload);
      if (habit) habit.completed = !habit.completed;
    },
    deleteHabit: (state, action: PayloadAction<string>) => {
      state.habits = state.habits.filter(h => h.id !== action.payload);
    },
    editHabit: (state, action: PayloadAction<Habit>) => {
      const index = state.habits.findIndex(h => h.id === action.payload.id);
      if (index !== -1) state.habits[index] = action.payload;
    },
    clearCompleted: (state) => {
      state.habits = state.habits.filter(h => !h.completed);
    },
    setFilter: (state, action: PayloadAction<string>) => {
      state.filter = action.payload;
    },
  },
});

export const { addHabit, toggleHabit, deleteHabit, editHabit, clearCompleted, setFilter } = habitSlice.actions;
export default habitSlice.reducer;