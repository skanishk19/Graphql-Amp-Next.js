//  Build a crud application using Redux-Toolkit for state management. Allow users to 
// add, remove, delete and update. 


import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { configureStore, createSlice } from "@reduxjs/toolkit";
import { Provider, useDispatch, useSelector } from "react-redux";

const crudSlice = createSlice({
  name: "crud",
  initialState: [],
  reducers: {
    addItem: (state, action) => {
      state.push({
        id: Date.now(),
        text: action.payload,
      });
    },
    deleteItem: (state, action) => {
      return state.filter((item) => item.id !== action.payload);
    },
    updateItem: (state, action) => {
      const { id, newText } = action.payload;
      const item = state.find((i) => i.id === id);
      if (item) item.text = newText;
    },
  },
});

const { addItem, deleteItem, updateItem } = crudSlice.actions;

const store = configureStore({
  reducer: {
    crud: crudSlice.reducer,
  },
});

function AddTodo() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!text.trim()) return;
    dispatch(addItem(text));
    setText("");
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <input
        type="text"
        placeholder="Enter text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: 8 }}
      />
      <button
        onClick={handleAdd}
        style={{ padding: "8px 12px", marginLeft: 10 }}
      >
        Add
      </button>
    </div>
  );
}

function TodoList() {
  const todos = useSelector((state) => state.crud);
  const dispatch = useDispatch();

  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditText(item.text);
  };

  const saveUpdate = (id) => {
    dispatch(updateItem({ id, newText: editText }));
    setEditingId(null);
    setEditText("");
  };

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {todos.map((item) => (
        <li key={item.id} style={{ marginBottom: 12 }}>
          {editingId === item.id ? (
            <>
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                style={{ padding: 6 }}
              />
              <button
                onClick={() => saveUpdate(item.id)}
                style={{ marginLeft: 10, padding: "6px 10px" }}
              >
                Save
              </button>
            </>
          ) : (
            <>
              <span>{item.text}</span>
              <button
                onClick={() => startEdit(item)}
                style={{ marginLeft: 10, padding: "6px 10px" }}
              >
                Edit
              </button>
            </>
          )}

          <button
            onClick={() => dispatch(deleteItem(item.id))}
            style={{ marginLeft: 10, padding: "6px 10px" }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

function App() {
  return (
    <Provider store={store}>
      <div style={{ padding: 20 }}>
        <h2>Redux Toolkit CRUD App</h2>
        <AddTodo />
        <TodoList />
      </div>
    </Provider>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);