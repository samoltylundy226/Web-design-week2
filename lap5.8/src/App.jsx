import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const ColorPicker = ({ onColorSelect }) => {
  <input type="color" onChange={(e) => onColorSelect(e.target.value)} />
};

function App() {
  const [bg, setBg] = useState("#ffffff");
  return (
    <div style={{ backgroundColor: bg, height: "100vh" }}>
      <ColorPicker onColorSelect={setBg} />
    </div>
  );
}

export default App;