import { MdDelete, MdOutlineCancel } from "react-icons/md"
import { FaSave, FaEdit } from "react-icons/fa";
import { useState } from "react"

const TaskItem = ({ task, setTasks }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)

  const toggleCompleted = () => {
    setTasks(prev =>
      prev.map(t =>
        t.id === task.id
          ? { ...t, isCompleted: !t.isCompleted }
          : t
      )
    )
  }

  const deleteTask = () => {
    setTasks(prev =>
      prev.filter(t => t.id !== task.id)
    )
  }

  return (
    <div className="task-item">
      {isEditing ? (
        <>
          <input
            className="edit-input"
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />

          <button
            className="save-button"
            onClick={() => {
              setTasks(prev =>
                prev.map(t =>
                  t.id === task.id
                    ? { ...t, title: editTitle }
                    : t
                )
              )
              setIsEditing(false)
            }}
          >
            <FaSave />
          </button>

          <button
            className="cancel-button"
            onClick={() => {
              setEditTitle(task.title)
              setIsEditing(false)
            }}
          >
            <MdOutlineCancel />
          </button>
        </>
      ) : (
        <div  className="task-content">
          <input
            type="checkbox"
            checked={task.isCompleted}
            onChange={toggleCompleted}
          />

          <span className="task-title">{task.title}</span>

          <button  className="edit-button" onClick={() => setIsEditing(true)}>
            <FaEdit />
          </button>

          <button  className="delete-button" onClick={deleteTask}>
            <MdDelete />
          </button>
        </div>
      )}
    </div>
  )
}

export default TaskItem
