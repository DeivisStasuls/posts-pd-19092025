import { useState } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState(null);
  const x= document.getElementById(3);
  

  return (
    <>
      <div>
        
      </div>
      <h1>ToDo List</h1>
      <div className="card">
        
        <input type="text" name="" id="3" />
        <button onClick={()=>{
          setTask(x.value);
        }}>Add</button>
        <li>
          {task}
        </li>
      </div>
    </>
  )
}

export default App
