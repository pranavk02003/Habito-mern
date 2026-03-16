import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  habits: [],
};

const habitsSlice = createSlice({
  name: "habits",
  initialState,
  reducers: {

  addHabit: (state, action) => {
  state.habits.push({
    ...action.payload,
    streak: 0
  });
},

   toggleHabit: (state, action) => {

  const habit = state.habits.find(h => h.id === action.payload);

  if (habit) {

    habit.completed = !habit.completed;

    if (habit.completed) {
      habit.streak += 1;
    }

  }

},

    deleteHabit: (state, action) => {
      state.habits = state.habits.filter(
        (h) => h.id !== action.payload
      );
    },

  },
});

export const { addHabit, toggleHabit, deleteHabit } = habitsSlice.actions;

export default habitsSlice.reducer;