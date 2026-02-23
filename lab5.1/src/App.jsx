import { useState } from 'react'
import './App.css'


const AuthorInfo = ({user}) => {
  return <div className="author-info">{user.name} - {user.role}</div>;
}
const PostHeader = ({user}) => <AuthorInfo user={user} />
const PostItem = ({user}) => <PostItem user={user} />
const FeedList = ({user}) => <PostItem user={user} />

function App() {
  const [user] = useState({name: "Ronan", role: "Admin"});
  return <FeedList user={user} />;
}

export default App