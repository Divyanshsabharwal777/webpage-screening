import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';

function App() {
  return (
    <div className="min-h-screen" style={{
      backgroundColor: '#0b1a0e'
    }}>
      <Navbar />
      <Home />
    </div>
  );
}

export default App;
