import { useState } from "react";

export default function TodoList() {
  const [tasks, setTasks] = useState<string[]>([]);
  const [task, setTask] = useState("");

  const addTask = () => {
    if (task.trim()) {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  const removeTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="h-full w-full p-6">
      <h1 className="text-2xl font-bold mb-4">Lista de Tareas</h1>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          className="border rounded-lg p-2 flex-1"
          placeholder="Nueva tarea"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button
          onClick={addTask}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Agregar
        </button>
      </div>
      <ul className="space-y-2">
        {tasks.map((t, index) => (
          <li key={index} className="flex justify-between items-center">
            <span>{t}</span>
            <button
              onClick={() => removeTask(index)}
              className="text-red-500 hover:underline"
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}