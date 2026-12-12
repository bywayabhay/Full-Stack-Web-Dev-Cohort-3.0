import TaskCard from "./TaskCard.jsx";
import TaskForm from "./TaskForm.jsx";

export default function Tasks({ tasks, setTasks }) {
  function createTask({ title, priority, description }) {
    const newTask = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      priority,
      completed: false,
      projectId: null,
      createdAt: new Date().toISOString(),
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

  return (
    <main className="mx-auto max-w-4xl px-5 pb-10 sm:px-6">
      <TaskForm onCreateTask={createTask} />

      {tasks.length === 0 ? (
        <p className="mt-8 text-center text-neutral-400">No tasks yet.</p>
      ) : (
        <ul aria-label="Tasks" className="mt-8 grid gap-5 sm:grid-cols-2">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </ul>
      )}
    </main>
  );
}
