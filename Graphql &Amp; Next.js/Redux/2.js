// Build a todo list application using Recoil for state management. Allow users to add, 
// remove, and mark tasks as complete.

import React, { useState } from "react";
import { RecoilRoot, atom, useRecoilState, useRecoilValue } from "recoil";


const todoListState = atom({
  key: "todoListState",
  default: [],
});


function AddTodo() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useRecoilState(todoListState);

  const addTodo = () => {
    if (!text.trim()) return;

    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setText("");
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Add new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: "8px", width: "200px" }}
      />
      <button onClick={addTodo} style={{ marginLeft: "10px", padding: "8px" }}>
        Add
      </button>
    </div>
  );
}

function TodoItem({ item }) {
  const [todos, setTodos] = useRecoilState(todoListState);

  const toggleComplete = () => {
    const updated = todos.map((t) =>
      t.id === item.id ? { ...t, completed: !t.completed } : t
    );
    setTodos(updated);
  };

  const removeTodo = () => {
    setTodos(todos.filter((t) => t.id !== item.id));
  };

  return (
    <li style={{ marginBottom: "10px" }}>
      <input
        type="checkbox"
        checked={item.completed}
        onChange={toggleComplete}
      />
      <span
        style={{
          marginLeft: "10px",
          textDecoration: item.completed ? "line-through" : "none",
        }}
      >
        {item.text}
      </span>

      <button
        onClick={removeTodo}
        style={{ marginLeft: "15px", padding: "5px 10px" }}
      >
        Delete
      </button>
    </li>
  );
}


function TodoList() {
  const todoList = useRecoilValue(todoListState);

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {todoList.map((todo) => (
        <TodoItem key={todo.id} item={todo} />
      ))}
    </ul>
  );
}


export default function App() {
  return (
    <RecoilRoot>
      <div style={{ padding: "20px" }}>
        <h2>Recoil Todo List</h2>
        <AddTodo />
        <TodoList />
      </div>
    </RecoilRoot>
  );
}