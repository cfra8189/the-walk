import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home/Home';
import Planner from './pages/Planner/Planner';
import WeeklyPage from './components/planner/WeeklyPage/WeeklyPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/planner/weekly" element={<WeeklyPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
