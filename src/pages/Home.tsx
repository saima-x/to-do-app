import React, { useState, useEffect } from 'react';
import Modal from '../components/Modal';
import '../App.css';

const Home: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [tasks, setTasks] = useState<string[]>([]);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task: string) => {
    setTasks([...tasks, task]);
  };

  const deleteTask = (index: number) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="home-page">
      <h1 className="title">Do or Don’t</h1>
      <p className="tagline">Either way, it’s on the list!</p>

      <button className="add-btn" onClick={() => setShowModal(true)}>
        Add to List
      </button>

      {showModal && (
        <Modal
          onClose={() => setShowModal(false)}
          tasks={tasks}
          addTask={addTask}
          deleteTask={deleteTask}
        />
      )}
    </div>
  );
};

export default Home;
