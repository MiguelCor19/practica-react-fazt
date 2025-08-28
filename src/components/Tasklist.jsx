import { Taskcard } from "./Taskcard";
import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

export const Tasklist = () => {
  const { tasks } = useContext(TaskContext);

  if (tasks.length === 0) {
    return <h1 className="text-amber-50 text-2xl font-bold ">No hay tarea aun</h1>;
  }
  return (
    <div className="grid grid-cols-4 gap-2 p-2 ">
      {tasks.map((task) => (
        <Taskcard task={task} key={task.id} />
      ))}
    </div>
  );
};
