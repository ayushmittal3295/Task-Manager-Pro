import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { getTasks, createTask, updateTask, deleteTask } from './services/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const response = await getTasks();
      setTasks(response.data);
    } catch (error) {
      console.error('Error loading tasks:', error);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      await createTask(taskData);
      loadTasks();
    } catch (error) {
      console.error('Error creating task:', error);
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      await updateTask(editingTask.id, taskData);
      setEditingTask(null);
      loadTasks();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await deleteTask(taskId);
      loadTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'ALL') return true;
    return task.status === filter;
  });

  const getStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.status === 'COMPLETED').length;
    const inProgress = tasks.filter(task => task.status === 'IN_PROGRESS').length;
    const pending = tasks.filter(task => task.status === 'PENDING').length;
    
    return { total, completed, inProgress, pending };
  };

  const stats = getStats();

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1><i className="fas fa-tasks"></i>Task Manager Pro</h1>
          <p>Stay organized and productive</p>
        </div>
      </header>

      <div className="container">
        <div className="stats-grid">
          <div className="stat-card total">
            <h3>Total Tasks</h3>
            <p>{stats.total}</p>
          </div>
          <div className="stat-card pending">
            <h3>Pending</h3>
            <p>{stats.pending}</p>
          </div>
          <div className="stat-card progress">
            <h3>In Progress</h3>
            <p>{stats.inProgress}</p>
          </div>
          <div className="stat-card completed">
            <h3>Completed</h3>
            <p>{stats.completed}</p>
          </div>
        </div>

        <div className="main-content">
          <div className="form-section">
            <TaskForm 
              onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
              editingTask={editingTask}
              onCancel={handleCancelEdit}
            />
          </div>

          <div className="tasks-section">
            <div className="tasks-header">
              <h2>Tasks</h2>
              <div className="filter-buttons">
                <button 
                  className={`filter-btn ${filter === 'ALL' ? 'active' : ''}`}
                  onClick={() => setFilter('ALL')}
                >
                  All
                </button>
                <button 
                  className={`filter-btn ${filter === 'PENDING' ? 'active' : ''}`}
                  onClick={() => setFilter('PENDING')}
                >
                  Pending
                </button>
                <button 
                  className={`filter-btn ${filter === 'IN_PROGRESS' ? 'active' : ''}`}
                  onClick={() => setFilter('IN_PROGRESS')}
                >
                  In Progress
                </button>
                <button 
                  className={`filter-btn ${filter === 'COMPLETED' ? 'active' : ''}`}
                  onClick={() => setFilter('COMPLETED')}
                >
                  Completed
                </button>
              </div>
            </div>
            
            <TaskList 
              tasks={filteredTasks}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;