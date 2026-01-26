import { useState } from 'react'
import './App.css'
import TaskForm from './components/TaskForm'
import TaskFilter from './components/TaskFilter'
import TaskList from './components/TaskList'

function App() {
  const [tasks, setTasks] =useState([])
  const [searchText, setSearchText] = useState("")
  const [ statusFilter, setStatusFilter] = useState("all")

  const filteredTasks = tasks.filter((task) => {
    //Arama Kontrolü
        const searchMatch = task.title
          .toLowerCase()
          .includes(searchText.toLowerCase())

    //Status Control
        const statusMatch =
          statusFilter === "all"
          ? true
          : statusFilter === "completed"
          ? task.isCompleted
          : !task.isCompleted

    //ikiside true olmalı
        return searchMatch && statusMatch
  }
)

  return (
    <>
      <h1>Todo Manager</h1>
      <TaskForm setTasks = {setTasks}/>
      <TaskFilter
        searchText ={searchText}
        setSearchText = {setSearchText}
        statusFilter = {statusFilter}
        setStatusFilter = {setStatusFilter}
      />
      <TaskList 
        tasks = {filteredTasks}
        setTasks={setTasks}
        />

    </>
  )
}

export default App
