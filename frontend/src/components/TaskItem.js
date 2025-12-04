import React from 'react';

const TaskItem = ({ task, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'HIGH': return 'fas fa-arrow-up text-danger';
      case 'MEDIUM': return 'fas fa-minus text-warning';
      case 'LOW': return 'fas fa-arrow-down text-success';
      default: return 'fas fa-minus';
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'COMPLETED': return 'status-completed';
      case 'IN_PROGRESS': return 'status-in-progress';
      case 'PENDING': return 'status-pending';
      default: return '';
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'HIGH': return 'priority-high';
      case 'MEDIUM': return 'priority-medium';
      case 'LOW': return 'priority-low';
      default: return '';
    }
  };

  return (
    <div className="task-item">
      <div className="task-header">
        <div className="task-title-section">
          <h4 className="task-title">{task.title}</h4>
          <div className="task-meta">
            <span className={`priority-badge ${getPriorityClass(task.priority)}`}>
              <i className={getPriorityIcon(task.priority)}></i>
              {task.priority.toLowerCase()}
            </span>
            <span className={`status-badge ${getStatusClass(task.status)}`}>
              {task.status.replace('_', ' ').toLowerCase()}
            </span>
          </div>
        </div>
        <div className="task-actions">
          <button 
            className="btn-edit"
            onClick={() => onEdit(task)}
            title="Edit task"
          >
            <i className="fas fa-edit"></i>
          </button>
          <button 
            className="btn-delete"
            onClick={() => onDelete(task.id)}
            title="Delete task"
          >
            <i className="fas fa-trash"></i>
          </button>
        </div>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-footer">
        <div className="task-dates">
          <span className="due-date">
            <i className="fas fa-calendar"></i>
            {formatDate(task.dueDate)}
          </span>
          <span className="created-date">
            Created: {new Date(task.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;