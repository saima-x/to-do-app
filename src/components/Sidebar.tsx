import React from 'react';
import '../App.css';

interface SidebarProps {
  setPage: (page: 'home' | 'contact') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ setPage }) => {
  return (
    <div className="sidebar">
      <h2 className="logo">Do or Don’t</h2>
      <ul>
        <li onClick={() => setPage('home')}>Home</li>
        <li onClick={() => setPage('contact')}>Contact Us</li>
      </ul>
    </div>
  );
};

export default Sidebar;
