import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState([]);

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const token = localStorage.getItem("token");
  console.log("TOKEN =", token);

  const fetchTasks = async () => {
    try {
      const response = await api.get("/tasks/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title || !description) {
      alert("Fill all fields");
      return;
    }

    try {
      await api.post(
        "/tasks/",
        {
          title,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTitle("");
      setDescription("");

      fetchTasks();

      alert("Task Added Successfully");
    } catch (err) {
      console.log(err);
      alert("Unable to create task");
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  const updateTask = async () => {
  try {
    await api.put(
     `/tasks/${editingId}`,
      {
        title: editTitle,
        description: editDescription,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setEditingId(null);
    setEditTitle("");
    setEditDescription("");

    fetchTasks();

    alert("Task Updated Successfully");
  } catch (err) {
    console.log(err);
    alert("Unable to update task");
  }
}

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="container">
      <h1>Task Manager Dashboard</h1>

      <br />

      <input
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />
      <br />

      <textarea
        placeholder="Task Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />
      <br />

      <button onClick={addTask}>Add Task</button>

      <button
        onClick={logout} className="logout">
        Logout
      </button>

      <hr />

      <h2>My Tasks</h2>

      {tasks.length === 0 ? (
        <p>No Tasks Found</p>
      ) : (
        /*tasks.map((task) => (
          <div
            key={task.id} className="task-card"
          >
            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <button
              onClick={() => deleteTask(task.id)}
            >
              Delete
            </button>
          </div>
        ))*/
       tasks.map((task) => (
<div key={task.id} className="task-card">
  {editingId === task.id ? (
    <>
      <input
        value={editTitle}
        onChange={(e) => setEditTitle(e.target.value)}
      />

      <textarea
        value={editDescription}
        onChange={(e) => setEditDescription(e.target.value)}
      />

      <button onClick={updateTask}>Save</button>

      <button onClick={() => setEditingId(null)}>
        Cancel
      </button>
    </>
  ) : (
    <>
      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <button
        onClick={() => {
          setEditingId(task.id);
          setEditTitle(task.title);
          setEditDescription(task.description);
        }}
      >
        Edit
      </button>

      <button onClick={() => deleteTask(task.id)}>
        Delete
      </button>
    </>
  )}
</div>
       ))

      )}
    </div>
  );
}

export default Dashboard;