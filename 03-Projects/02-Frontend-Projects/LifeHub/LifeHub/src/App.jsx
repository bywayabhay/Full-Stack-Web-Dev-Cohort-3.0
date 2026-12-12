import { useState } from "react";
import Dashboard from "./assets/components/Dashboard.jsx";
import Navbar from "./assets/components/Navbar.jsx";
import Tasks from "./assets/components/Tasks.jsx";

export default function App() {
  const [isTasksPageVisible, setIsTasksPageVisible] = useState(false);
  const [tasks, setTasks] = useState([]);
  return (
    <div className="min-h-screen bg-black">
      <Navbar
        isTasksPageVisible={isTasksPageVisible}
        setIsTasksPageVisible={setIsTasksPageVisible}
      />

      {isTasksPageVisible ? (
        <Tasks tasks={tasks} setTasks={setTasks} />
      ) : (
        <Dashboard tasks={tasks} />
      )}
    </div>
  );
}
