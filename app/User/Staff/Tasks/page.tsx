'use client';

import { useState, useEffect } from "react";
import "./Tasks.css";
import { defaultTasks } from "../../../Data/Data";

export default function TasksPage() {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  // Load from localStorage when page opens
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTasks = localStorage.getItem("tasks");

      if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
      } else {
        setTasks(defaultTasks);
        localStorage.setItem("tasks", JSON.stringify(defaultTasks));
      }
    }
  }, []);

  // Save whenever tasks change
  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks]);

  // Add task
  const addTask = () => {
    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title,
      status: "Pending"
    };

    const updated = [...tasks, newTask];
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));

    setTitle("");
  };

  // Update status
  const updateStatus = (id, status) => {
    const updated = tasks.map(task =>
      task.id === id ? { ...task, status } : task
    );

    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  // Delete task
  const deleteTask = (id) => {
    const updated = tasks.filter(task => task.id !== id);

    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  return (
    <div className="task-container">

      {/* Header */}
      <div className="task-header">
        <div className="left">Tasks</div>
        <div className="right">Task view & status update</div>
      </div>

      {/* Add Task */}
      <div className="add-task">
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      {/* Task List */}
      <table>
        <thead>
          <tr>
            <th>Task</th>
            <th>Status</th>
            <th>Update</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map(task => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>{task.status}</td>

              <td>
                <select
                  value={task.status}
                  onChange={(e) => updateStatus(task.id, e.target.value)}
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Done</option>
                </select>
              </td>

              <td>
                <button
                  className="delete-btn2"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}
 