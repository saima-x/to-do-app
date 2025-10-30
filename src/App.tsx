import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Contact from './pages/Contact';
import './App.css';

const App: React.FC = () => {
  const [page, setPage] = useState<'home' | 'contact'>('home');

  return (
    <div className="app-container">
      <Sidebar setPage={setPage} />
      <div className="content">
        {page === 'home' ? <Home /> : <Contact />}
      </div>
    </div>
  );
};

export default App;
