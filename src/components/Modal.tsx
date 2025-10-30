import React, { useState } from 'react';
import TaskList from './TaskList';
import '../App.css';

interface ModalProps {
  onClose: () => void;
  tasks: string[];
  addTask: (task: string) => void;
  deleteTask: (index: number) => void;
}

const Modal: React.FC<ModalProps> = ({ onClose, tasks, addTask, deleteTask }) => {
  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (input.trim() === '') return;
    addTask(input);
    setInput('');
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>To-Do List</h2>
        <div className="input-row">
          <input
            type="text"
            placeholder="Add your task"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={handleAdd}>+ Add</button>
        </div>
        <TaskList tasks={tasks} deleteTask={deleteTask} />
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default Modal;
