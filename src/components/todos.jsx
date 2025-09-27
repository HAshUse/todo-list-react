import React, { useState } from 'react'
import '../App.css'

export default function todos() {

  const [getInput, setInput] = useState("");
  const [getTodos, setTodos] = useState([]);


  // console.log(getInput);


  function AddTodo() {
    
    
    if(getInput === '') {
      alert("please enter something");
    }else {
     const newTodos = {key:Date.now().toString(),todo:getInput,completed:false};
     setTodos([...getTodos,newTodos]);
     setInput("");
    }
  }

  function removeTodo(remove) {
    setTodos(getTodos.filter(todo => todo.key !== remove));
  }

  function ToggleCheckBox(checked) {
    setTodos(getTodos.map((item) => 
            item.key === checked ? {...item, completed: !item.completed } : item
    ));
  }
  return (
    <>
      <div className='container'>
        <h1>To-Do List</h1>
        <div className='input'>
          <input type='text' value={getInput} placeholder='Add a new Task...' onChange={(e) => setInput(e.target.value)}></input>
          <button className='Addbtn' onClick={AddTodo} >Add</button>
          </div>
        <div className='todos'>
          {getTodos.map((item) => (
            <li className='list' key={item.key}>
              <input id='input' type='checkbox' checked={item.completed} onChange={() => ToggleCheckBox(item.key)}></input>
              <span style={{textDecoration : item.completed ? "line-through" : "none"}}>{item.todo}</span>
              <button className='deletebtn' onClick={() => removeTodo(item.key)}>delete</button>
              </li>
          ))}
        </div>
      </div>
    </>
  )
}
