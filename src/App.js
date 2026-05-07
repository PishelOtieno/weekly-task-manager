import './App.css';
import Navbar from './Navbar';
import Home from './Home';
import { useState } from 'react';

function App() {
  const [tasks, setTasks] = useState([
    //{ taskTitle: "Complete the project documentation", taskDescription: "", dueDate: "" },
    //{ taskTitle: "Review pull requests", taskDescription: "", dueDate: "" },
    //{ taskTitle: "Plan the next sprint", taskDescription: "", dueDate: "" }
  ]);

  const addTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  const url = "https://google.com";
  return (
    <div className="App">
      <Navbar />
      <div className="Content">
          <Home tasks={tasks} addTask={addTask} />
          <a href={url} target="_blank" rel="noopener noreferrer">Visit Google</a>
        </div>


    </div>
  );
};

export default App;
