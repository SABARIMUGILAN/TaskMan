import React from 'react'
import { useState } from 'react'
export default function TaskForm({addTask}) {
    const [task, setTask] = useState('');
    const [priority, setPriority] = useState("Medium")
    const [category, setCategory] = useState("General")
    const [error, setError] = useState("");

    const handlesubmit = (e)=>{
        e.preventDefault();
        if (task.trim() === "") {
        setError("Please enter a task.");
        return;
        }

        setError("");

        addTask({text:task, priority, category, completed: false})
        //Reset State:
        setTask("");
        setPriority("Medium")
        setCategory('General')
    }
  return (
    <form onSubmit={handlesubmit} className='task-form'>
        <div id="inp">
            <input 
            id ='new'
            type = "text"
            placeholder='Enter Your Task'
            value={task}
            onChange={(e)=>setTask(e.target.value)} />
            {error && <p className="error">{error}</p>}
            <button type='submit'>Add Task</button>
        </div>

        <div id="btns">
            <select value={priority} onChange={(e)=>setPriority(e.target.value)}>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
            </select>

            <select value={category} onChange={(e)=>setCategory(e.target.value)}>
                <option value="General">General</option>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
            </select>
        </div>
    </form>
  )
}