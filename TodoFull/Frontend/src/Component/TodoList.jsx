import React, { useEffect, useState } from 'react'
import axios from 'axios';

function TodoList() {
  const [values, setValues] = useState("")
  const [data, setData] = useState([])
  const [editId, setEditId] = useState(null)

  
  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:4000/AllData")
      setData(res.data)
    } catch (err) {
      console.error("Error fetching todos:", err)
    }
  }

  const handleTodo = async () => {
    if (!values) return

    const times = new Date().toLocaleTimeString()

    try {
      if (editId) { 
        await axios.put(`http://localhost:4000/UpdateTodo/${editId}`, {
          values,
          times,
          update_ty:"U"
        })
        setEditId(null)
      } else {
        await axios.post("http://localhost:4000/AddTodo", {
          values,
          times,
          update_ty:"A"
        })
      }
      setValues("")
      fetchData()   
    } catch (err) {
      console.error("Error adding/updating todo:", err)
    }
  }
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:4000/DeleteTodo/${id}`)
      fetchData()  
    } catch (err) {
      console.error("Error deleting todo:", err)
    }
  }
  const handleEdit = (todo) => {
    setValues(todo.values)
    setEditId(todo._id)
  }
  return (
    <div className='bg-gray-100 p-6 rounded-lg max-w-md mx-auto mt-10 shadow-md'>
      <h3 className='text-2xl font-bold mb-4 text-center'>Todo List</h3>

      <div className='flex gap-2 mb-4'>
        <input
          type="text"
          value={values}
          onChange={e => setValues(e.target.value)}
          placeholder='Enter the Todo'
          className='flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400'
        />
        <button
          onClick={handleTodo}
          className='px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition'
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <ul>
        {data.map((item) => (
          <li
            key={item._id}
            className='flex justify-between items-center bg-white px-4 py-2 mb-2 rounded shadow-sm'
          >
            <span>{item.values}</span>
            <div className='flex gap-2'>
              <button
                onClick={() => handleEdit(item)}
                className={`px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition text-sm `}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(item._id)}
                className='px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition text-sm'
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TodoList
