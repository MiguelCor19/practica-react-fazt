import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

export const Taskcard = ({ task}) => {
  const { deleteTask } = useContext(TaskContext);
  return (
    <div className="bg-gray-800 text-white rounded-md p-2 capitalize">
      <h2 className="text-3xl text-bold">{task.title}</h2>
      <p className="text-gray-500">{task.description}</p>
    {/*   <h3>{task.destacado && <span> 🔥 Producto destacado</span>}</h3> */}
      <button className="bg-rose-500 p-1 font-medium rounded-sm mt-4 flex items-center hover:bg-amber-300 cursor-pointer" onClick={() => deleteTask(task.id)}>Eliminar</button>
    </div>
  );
};
