import { useState } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState(null);
  const x= document.getElementById("3");
  const y= document.getElementById('4');
function createTask(){
  document.createElement("new-li");

  setTask(x.value);
}
  return (
    <>
      <div>
      </div>
      <h1>ToDo List</h1>
      <div className="card">
        <input type="text" name="" id="3" />
        <button onClick={()=>{
          createTask();
        }}>Add</button>
        <li id='4'>
          {task}
        </li>
      </div>
    </>
  )
}

export default App
