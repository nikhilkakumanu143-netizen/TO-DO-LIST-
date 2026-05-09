import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterButtons from "./components/FilterButtons";

const API_URL = "https://to-do-list-backend-wfn3.onrender.com/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  // Fetch Tasks
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get(API_URL);
    setTasks(res.data);
  };

  // Add Task
  const addTask = async (text) => {
    const res = await axios.post(API_URL, { text });

    setTasks([res.data, ...tasks]);
  };

  // Delete Task
  const deleteTask = async (id) => {
    await axios.delete(`${API_URL}/${id}`);

    setTasks(tasks.filter((task) => task._id !== id));
  };

  // Toggle Complete
  const toggleComplete = async (task) => {
    const res = await axios.put(`${API_URL}/${task._id}`, {
      completed: !task.completed,
    });

    setTasks(
      tasks.map((t) => (t._id === task._id ? res.data : t))
    );
  };

  // Edit Task
  const editTask = async (id, text) => {
    const res = await axios.put(`${API_URL}/${id}`, { text });

    setTasks(
      tasks.map((task) =>
        task._id === id ? res.data : task
      )
    );
  };

  // Filtering
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div className="container">
      <h1>To-Do App</h1>

      <TaskForm addTask={addTask} />

      <FilterButtons filter={filter} setFilter={setFilter} />

      <TaskList
        tasks={filteredTasks}
        deleteTask={deleteTask}
        toggleComplete={toggleComplete}
        editTask={editTask}
      />
    </div>
  );
}

export default App;