import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import TrainingModule from './pages/TrainingModule';
import './index.css';

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/training/:id" element={<TrainingModule />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
