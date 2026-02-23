import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function TaskList({tasks}) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>{task.text}</li>
      ))}
    </ul>
  );
}

function EmptyMessage() {
  return <p>No tasks available</p>;
}

function App() {
  const tasks = [];
  return (
    <div>
      {tasks.length > 0 ? <TaskList tasks={tasks} /> : <EmptyMessage />}
    </div>
  );
}

export default App;