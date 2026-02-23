
import './App.css'

export const Layout = ({ children }) => (
  <div className="app-container">
    <nav>Navbar</nav>
    {children}
    <footer>Footer</footer>
  </div>
);

export function App() {
  return (
    <Layout>
      <h1>Hello World</h1>
    </Layout>
  );
}

