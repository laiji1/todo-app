import React, { useState, useEffect } from 'react';
import './TaskForm.css';

const TaskForm = ({ onSubmit, initialData, onCancel, isEditing }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: 'MEDIUM',
        status: 'PENDING', // Default to PENDING for new tasks
        due_date: ''
    });
    
    const [showSuccess, setShowSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title || '',
                description: initialData.description || '',
                priority: initialData.priority || 'MEDIUM',
                status: initialData.status || 'PENDING',
                due_date: initialData.due_date ? initialData.due_date.slice(0, 16) : ''
            });
        }
    }, [initialData]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        // Clear error for this field when user types
        if (errors[e.target.name]) {
            setErrors({
                ...errors,
                [e.target.name]: ''
            });
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.title.trim()) {
            newErrors.title = 'Title is required';
        }
        if (formData.title.length > 200) {
            newErrors.title = 'Title must be less than 200 characters';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }
        
        setIsSubmitting(true);
        
        // Prepare data - ensure status defaults to PENDING for new tasks
        const submitData = {
            ...formData,
            status: isEditing ? formData.status : 'PENDING' // Force PENDING for new tasks
        };
        
        const success = await onSubmit(submitData);
        
        if (success) {
            if (!isEditing) {
                // Clear form for new tasks
                setFormData({
                    title: '',
                    description: '',
                    priority: 'MEDIUM',
                    status: 'PENDING',
                    due_date: ''
                });
                // Show success message
                setShowSuccess(true);
                setTimeout(() => setShowSuccess(false), 3000);
            }
        }
        
        setIsSubmitting(false);
    };

    return (
        <div className="task-form-container">
            <h2>{isEditing ? '✏️ Edit Task' : '➕ Add New Task'}</h2>
            
            {/* Success Message */}
            {showSuccess && !isEditing && (
                <div className="success-message">
                    ✅ Task added successfully!
                </div>
            )}
            
            <form onSubmit={handleSubmit} className="task-form">
                <div className="form-group">
                    <label htmlFor="title">Title *</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter task title"
                        className={errors.title ? 'error-input' : ''}
                    />
                    {errors.title && <span className="error-text">{errors.title}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Enter task description (optional)"
                        rows="3"
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="priority">Priority</label>
                        <select
                            id="priority"
                            name="priority"
                            value={formData.priority}
                            onChange={handleChange}
                        >
                            <option value="LOW">🔵 Low</option>
                            <option value="MEDIUM">🟡 Medium</option>
                            <option value="HIGH">🔴 High</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="status">Status</label>
                        <select
                            id="status"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            disabled={!isEditing} // Disable for new tasks
                        >
                            <option value="PENDING">⏳ Pending</option>
                            <option value="IN_PROGRESS">🔄 In Progress</option>
                            <option value="COMPLETED">✅ Completed</option>
                        </select>
                        {!isEditing && (
                            <small className="help-text">
                                New tasks automatically start as "Pending"
                            </small>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="due_date">Due Date</label>
                        <input
                            type="datetime-local"
                            id="due_date"
                            name="due_date"
                            value={formData.due_date}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="form-actions">
                    <button 
                        type="submit" 
                        className="btn-submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? '⏳ Processing...' : (isEditing ? '✏️ Update Task' : '➕ Add Task')}
                    </button>
                    {isEditing && (
                        <button type="button" className="btn-cancel" onClick={onCancel}>
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default TaskForm;