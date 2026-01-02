import { createSlice } from "@reduxjs/toolkit";

const usersSlice = createSlice({
  name: "users",
  initialState: {
    items: [
      { id: 1, firstName: "Иван", lastName: "Петров", age: 25 },
      { id: 2, firstName: "Мария", lastName: "Сидорова", age: 30 }
    ],
    nextId: 3
  },
  reducers: {
    addUser(state, action) {
      state.items.push({
        id: state.nextId,
        ...action.payload
      });
      state.nextId++;
    },
    updateUser(state, action) {
      const index = state.items.findIndex(
        u => u.id === action.payload.id
      );
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteUser(state, action) {
      state.items = state.items.filter(
        u => u.id !== action.payload
      );
    }
  }
});

export const { addUser, updateUser, deleteUser } = usersSlice.actions;
export default usersSlice.reducer;
