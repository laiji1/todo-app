import React, { useState, useEffect } from 'react';
import './App.css';
import taskService from './services/taskService';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingTask, setEditingTask] = useState(null);

    // Load tasks on component mount
    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        try {
            setLoading(true);
            const data = await taskService.getTasks();
            setTasks(data);
            setError(null);
        } catch (err) {
            setError('Failed to load tasks. Please check if backend is running.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateTask = async (taskData) => {
        try {
            const newTask = await taskService.createTask(taskData);
            setTasks([newTask, ...tasks]);
            return true;
        } catch (err) {
            setError('Failed to create task.');
            return false;
        }
    };

    const handleUpdateTask = async (id, taskData) => {
        try {
            const updatedTask = await taskService.updateTask(id, taskData);
            setTasks(tasks.map(task => task.id === id ? updatedTask : task));
            setEditingTask(null);
            return true;
        } catch (err) {
            setError('Failed to update task.');
            return false;
        }
    };

    const handleDeleteTask = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await taskService.deleteTask(id);
                setTasks(tasks.filter(task => task.id !== id));
            } catch (err) {
                setError('Failed to delete task.');
            }
        }
    };

    const handleEditTask = (task) => {
        setEditingTask(task);
    };

    const handleCancelEdit = () => {
        setEditingTask(null);
    };

    return (
        <div className="App">
            <header className="app-header">
                <h1>📝 To-Do List Application</h1>
            </header>
            
            <div className="container">
                {error && (
                    <div className="error-message">
                        {error}
                        <button onClick={() => setError(null)}>×</button>
                    </div>
                )}
                
                <TaskForm
                    onSubmit={editingTask ? 
                        (data) => handleUpdateTask(editingTask.id, data) : 
                        handleCreateTask}
                    initialData={editingTask}
                    onCancel={handleCancelEdit}
                    isEditing={!!editingTask}
                />
                
                {loading ? (
                    <div className="loading">Loading tasks...</div>
                ) : (
                    <TaskList
                        tasks={tasks}
                        onEdit={handleEditTask}
                        onDelete={handleDeleteTask}
                    />
                )}
            </div>
        </div>
    );
}

export default App;