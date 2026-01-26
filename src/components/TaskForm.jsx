import { useState } from 'react'
import { IoMdAddCircle } from "react-icons/io";



const TaskForm = ({setTasks}) => {
  const [title, setTitle] = useState("")

  const handleSubmit = (e) =>{
    e.preventDefault()

    if(title.trim() === '') return

    const newTask = {
      id : Date.now(),
      title : title,
      isCompleted : false
    }

    setTasks(prevTasks => [...prevTasks, newTask])
    setTitle('')
  } 
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          className='form-input'
          type='text'
          placeholder='Add new Task...'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button className='form-button' type='submit'><IoMdAddCircle /></button>
      </form>
    </div>
  )
}

export default TaskForm
