import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [posts, setPosts] = useState([]);
  const [newContent, setNewContent] = useState("");

const handleAdd = () => {
  setPosts([...posts, { id: Date.now(), text: newContent }]);
  setNewContent("");
};

return (
  <div>
    <input value={newContent} onChange={(e) => setNewContent(e.target.value)} />
    <button onClick={handleAdd}>Add Post</button>
  </div>
);
}

export default App;