import React, { useState } from 'react';
import '../App.css';

interface TaskItemProps {
  task: string;
  deleteTask: () => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, deleteTask }) => {
  const [done, setDone] = useState(false);

  return (
    <li className="task-item">
      <span className={done ? 'done' : ''}>{task}</span>
      <div className="icons">
        <button onClick={() => setDone(!done)}>✔</button>
        <button onClick={deleteTask}>✖</button>
      </div>
    </li>
  );
};

export default TaskItem;
