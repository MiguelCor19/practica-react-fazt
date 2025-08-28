import { useState, useContext } from "react";
import { TaskContext } from "../context/TaskContext";

export const TaskForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription]  = useState("");
  const {createTask}= useContext(TaskContext);


  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(title, description);
    createTask({
      title,
      description,
    });
    setTitle("");
    setDescription("");
  };

  return (
    
    <form onSubmit={handleSubmit} className="bg-zinc-800 flex flex-col  max-w-md mx-auto">
      <h1 className="text-amber-50 text-3xl  mx-auto">Crea tu Tarea </h1>
        <input
          placeholder="Escribe tu tarea"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
        autoFocus
        className="bg-amber-50  mx-auto mt-2 mb-2 w-100"
        />
        <textarea
          placeholder="Describe la tarea "
          onChange={(e) => setDescription(e.target.value)}
        value={description}
        className="bg-amber-50 w-100 mx-auto
        "
        ></textarea>

      <button className="bg-amber-300 w-35 rounded-2xl mt-6 mb-6 hover:bg-red-400
        cursor-pointer mx-auto">Enviar</button>
      </form>
    
  );
};
