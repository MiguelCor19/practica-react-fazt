export const Ejercicios = ({tasks}) => {
  if (tasks.length === 0) {
    return <h3>No hay tarea aun</h3>
  }

  return (
    <div>
     
      {tasks.map((task) => (
        <div key={task.id}>
          <h1>{task.title}</h1>
          <h2>{task.description}</h2>
          <h3>{task.destacado && <span>Prueba</span>}</h3>
        </div>
      ))}
    </div>
  );
};
