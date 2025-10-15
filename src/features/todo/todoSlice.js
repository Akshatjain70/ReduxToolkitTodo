import {createSlice, nanoid} from '@reduxjs/toolkit';

const initialState = {
    todos: [{id: 1, text: "Hello world"}]
}
// slice make
export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
         addTodo: (state, action) => {
            const todo = { 
                id: nanoid(),
                text: action.payload
            }
            state.todos.push(todo)
         },
        //updateTodo: (state, action) => {
             //const { id, newText } = action.payload; // payload me dono chahiye

        //const todo = state.todos.find((t) => t.id === id);
          // if (todo) {
        //  todo.text = newText; // text update kar diya
      //}
//},
         removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id
            !== action.payload )
         },
    }
})

export const {addTodo, updateTodo, removeTodo} = todoSlice.actions
export default todoSlice.reducer
