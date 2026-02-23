import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


export const DeleteBtn = ({ id, onConfirm }) => (
  <button onClick={() => onConfirm(id)}>Delete</button>
);

function App() {
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      alert(`Item with id ${id} deleted!`);
    }
  };

  return <DeleteBtn id={123} onConfirm={handleDelete} />;
}

export default App