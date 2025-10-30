import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: {
    todoTitle: "",
    todoDescription: "",
    allTodos: [],
    
  },
  reducers: {
    setTodoTitle(state, action) {
      state.todoTitle = action.payload;
    },
    setTodoDescription(state, action) {
      state.todoDescription = action.payload;
    },
  },
});
export const todosReducer = todoSlice.reducer;
export const { setTodoTitle, setTodoDescription } = todoSlice.actions;
