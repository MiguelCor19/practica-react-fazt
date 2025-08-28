import { useState } from "react";

export const FormPage = ({createTask}) => {
  const [title, setTitle] = useState("");
  const handleSubmit = (e) => {
      e.preventDefault();
      const newTask = {
         title
      }
     createTask(newTask)
    };
    
  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Escriba du Tarea" onChange={(e)=>setTitle(e.target.value)}/>
      <button>Enviar</button>
    </form>
  );
};
