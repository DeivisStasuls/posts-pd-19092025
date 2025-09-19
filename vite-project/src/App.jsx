import { useState } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState(null);
  const x= document.getElementById("3");
  const y= document.getElementById('4');

function createTask(){
  const k = document.createElement("ul");
  k.appendChild({task});

  y.appendChild(k);
}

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
        <li id='4'>
          Last entered task:{task} 
        </li>
      </div>
    </>
  )
}

export default App
