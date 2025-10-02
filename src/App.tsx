import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import EngagementPage from './pages/EngagementPage';
// import WeddingPage from './pages/WeddingPage';
// import ReceptionPage from './pages/ReceptionPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/engagement" element={<EngagementPage />} />
          {/* <Route path="/wedding" element={<WeddingPage />} />
          <Route path="/reception" element={<ReceptionPage />} /> */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;