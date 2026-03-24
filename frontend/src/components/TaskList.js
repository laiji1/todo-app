import React, { useState } from 'react';
import './TaskList.css';

const TaskList = ({ tasks, onEdit, onDelete }) => {
    const [deletingId, setDeletingId] = useState(null);
    const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);

    const getPriorityClass = (priority) => {
        switch(priority) {
            case 'HIGH': return 'priority-high';
            case 'MEDIUM': return 'priority-medium';
            case 'LOW': return 'priority-low';
            default: return '';
        }
    };

    const getStatusClass = (status) => {
        switch(status) {
            case 'COMPLETED': return 'status-completed';
            case 'IN_PROGRESS': return 'status-in-progress';
            case 'PENDING': return 'status-pending';
            default: return '';
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'No due date';
        const date = new Date(dateString);
        return date.toLocaleString();
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            setDeletingId(id);
            await onDelete(id);
            setDeletingId(null);
            setShowDeleteSuccess(true);
            setTimeout(() => setShowDeleteSuccess(false), 2000);
        }
    };

    if (tasks.length === 0) {
        return (
            <div className="task-list-empty">
                <p>✨ No tasks yet. Add your first task above! ✨</p>
            </div>
        );
    }

    return (
        <div className="task-list">
            <h2>Your Tasks ({tasks.length})</h2>
            
            {showDeleteSuccess && (
                <div className="delete-success">
                    🗑️ Task deleted successfully!
                </div>
            )}
            
            <div className="tasks-container">
                {tasks.map(task => (
                    <div key={task.id} className={`task-card ${getPriorityClass(task.priority)}`}>
                        <div className="task-header">
                            <h3>
                                {task.status === 'COMPLETED' && '✅ '}
                                {task.title}
                            </h3>
                            <div className="task-actions">
                                <button 
                                    className="btn-edit"
                                    onClick={() => onEdit(task)}
                                    title="Edit task"
                                >
                                    ✏️
                                </button>
                                <button 
                                    className="btn-delete"
                                    onClick={() => handleDelete(task.id)}
                                    disabled={deletingId === task.id}
                                    title="Delete task"
                                >
                                    {deletingId === task.id ? '⏳' : '🗑️'}
                                </button>
                            </div>
                        </div>
                        
                        {task.description && (
                            <p className="task-description">{task.description}</p>
                        )}
                        
                        <div className="task-meta">
                            <span className={`task-status ${getStatusClass(task.status)}`}>
                                {task.status.replace('_', ' ')}
                            </span>
                            <span className={`task-priority ${getPriorityClass(task.priority)}`}>
                                {task.priority} Priority
                            </span>
                        </div>
                        
                        <div className="task-dates">
                            {task.due_date && (
                                <span>📅 Due: {formatDate(task.due_date)}</span>
                            )}
                            <span>📅 Created: {formatDate(task.created_at)}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TaskList;