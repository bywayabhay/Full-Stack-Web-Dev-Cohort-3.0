import { useState } from "react";
import Dashboard from "./assets/components/Dashboard.jsx";
import Navbar from "./assets/components/Navbar.jsx";
import Tasks from "./assets/components/Tasks.jsx";
import { seedTasks } from "./data/seed.js";

export default function App() {
  const [isTasksPageVisible, setIsTasksPageVisible] = useState(false);
  const [tasks] = useState(seedTasks);
  return (
    <div className="min-h-screen bg-black">
      <Navbar
        isTasksPageVisible={isTasksPageVisible}
        setIsTasksPageVisible={setIsTasksPageVisible}
      />

      {isTasksPageVisible ? (
        <Tasks tasks={tasks} />
      ) : (
        <Dashboard tasks={tasks} />
      )}
    </div>
  );
}
