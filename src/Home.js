import React, { useState } from 'react';

const Home = ({ tasks, addTask }) => {
    const [taskTitle, setTaskTitle] = useState('');
    const [taskDescription, setTaskDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [showForm, setShowForm] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        addTask({ taskTitle, taskDescription, dueDate });
        setTaskTitle('');
        setTaskDescription('');
        setDueDate('');
        setShowForm(false);
        alert('Task added successfully!');
    };

    const handleTaskTitleChange = (e) => {
        setTaskTitle(e.target.value);
    };

    const handleTaskDescriptionChange = (e) => {
        setTaskDescription(e.target.value);
    };

    const handleDueDateChange = (e) => {
        setDueDate(e.target.value);
    };
    return (
        <div className="home-section">
            <div className="hero">
                <h1>Welcome to the Weekly Task Manager</h1>
                <p>Manage your weekly tasks efficiently.</p>
            </div>

            {!showForm ? (
                <div className="tasks-list">
                    <div className="tasks-header">
                        <div>
                            <h2>Available Tasks</h2>
                            <p className="tasks-subtitle">Review your list before adding anything new.</p>
                         </div>
                        <button className="primary-button" onClick={() => setShowForm(true)}>
                            Add New Task
                        </button>
                    </div>

                    {tasks.length === 0 ? (
                        <div className="task-empty">No tasks yet. Click the button above to add your first task.</div>
                    ) : (
                        <ul>
                            {tasks.map((task, index) => (
                                <li key={index} className="task-item">
                                    <div>
                                        <h3>{task.taskTitle}</h3>
                                        {task.taskDescription && <p>{task.taskDescription}</p>}
                                        {task.dueDate && <small>Due: {task.dueDate}</small>}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            ) : (
                <div className="home-card">
                    <div className="card-header">
                        <h2>Add a New Task</h2>
                        <p>Enter the task details and save to your list.</p>
                    </div>
                    <form onSubmit={handleSubmit} className="form-grid">
                        <input
                            type="text"
                            placeholder="Task Title"
                            value={taskTitle}
                            onChange={handleTaskTitleChange}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Task Description"
                            value={taskDescription}
                            onChange={handleTaskDescriptionChange}
                            required
                        />
                        <input
                            type="date"
                            value={dueDate}
                            onChange={handleDueDateChange}
                            required
                        />
                        <div className="button-group">
                            <button type="submit" className="primary-button">
                                Save Task
                            </button>
                            <button type="button" className="secondary-button" onClick={() => setShowForm(false)}>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default Home;