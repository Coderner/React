import { useEffect, useState } from "react";

const ToDo =  () => {
  const [task, setTask] = useState("");
  const [filter, setFilter] = useState("all");
  const [tasks, setTasks] = useState(()=> JSON.parse(localStorage.getItem("tasks")) || []);

  useEffect(()=>{
    localStorage.setItem("tasks",JSON.stringify(tasks));
  },[tasks])

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: task, status:"pending"}]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const markCompleted = (id) =>{   
    setTasks(tasks.map((task)=>task.id===id ? {...task, status: "completed"} : task));
  }

  const pendingTasks = tasks.filter((t)=>t.status==="pending");
  const completedTasks = tasks.filter((t)=>t.status==="completed");

  const tasksToDisplay = filter==="all"? tasks : filter==="pending" ? pendingTasks : completedTasks;


  return (
    <div>
      <h3>To-Do App</h3>
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
        style={{padding:"4px"}}
      />
      <button onClick={addTask} style={{padding:"4px"}}>Add</button>
      
      <h5>List of Tasks</h5>
      <select id="filter" name="filter" value={filter} onChange={(e)=>setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>

      <p>Number of task pending: {pendingTasks?.length}</p>
      <ul>
        {tasksToDisplay?.map((t) => (
          <li key={t.id} style={{display:"flex", gap:"4px"}}>
            <div 
              style={{
                fontSize:"20px", 
                textDecoration: t.status==="completed"?"line-through":"none"
                }}
            >
              {t.text}
            </div> 
            <button onClick={() => deleteTask(t.id)}>x</button>
            <button onClick={() => markCompleted(t.id)}>Complete Task</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ToDo;