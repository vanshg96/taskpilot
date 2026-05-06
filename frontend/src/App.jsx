import { useState } from "react";
import axios from "axios";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [dashboard, setDashboard] = useState(null);
  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [token, setToken] = useState("");

  const API = "https://taskpilot-production-89d9.up.railway.app";

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        `${API}/api/auth/login`,
        {
          email,
          password,
        }
      );

      localStorage.setItem("token", res.data.token);

      setToken(res.data.token);

      alert("Login successful");

      fetchDashboard(res.data.token);
      fetchTasks(res.data.token);

    } catch (err) {
      console.log(err);
      alert("Login failed");
    }
  };

  const fetchDashboard = async (token) => {
    try {
      const res = await axios.get(
        `${API}/api/dashboard`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setDashboard(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const fetchTasks = async (token) => {
    try {
      const res = await axios.get(
        `${API}/api/tasks`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTasks(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const addTask = async () => {
    try {
      await axios.post(
        `${API}/api/tasks`,
        {
          title,
          description,
          priority: "medium",
          status: "todo",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Task added");

      setTitle("");
      setDescription("");

      fetchTasks(token);
      fetchDashboard(token);

    } catch (err) {
      console.log(err);
      alert("Failed to add task");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f7fb",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ color: "#1e3a8a" }}>TaskPilot</h1>

      {!dashboard ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "80vh",
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "30px",
              width: "350px",
              borderRadius: "10px",
              boxShadow: "0 0 10px rgba(0,0,0,0.1)",
            }}
          >
            <h2 style={{ marginBottom: "20px" }}>Login</h2>

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                padding: "12px",
                width: "100%",
                marginBottom: "15px",
                borderRadius: "5px",
                border: "1px solid #ccc",
                boxSizing: "border-box",
              }}
            />

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                padding: "12px",
                width: "100%",
                marginBottom: "15px",
                borderRadius: "5px",
                border: "1px solid #ccc",
                boxSizing: "border-box",
              }}
            />

            <button
              onClick={handleLogin}
              style={{
                padding: "12px",
                width: "100%",
                backgroundColor: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontSize: "16px",
              }}
            >
              Login
            </button>
          </div>
        </div>
      ) : (
        <div>
          <button
            onClick={logout}
            style={{
              padding: "10px 15px",
              backgroundColor: "#ef4444",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              marginBottom: "20px",
            }}
          >
            Logout
          </button>

          <h2>Dashboard</h2>

          <div
            style={{
              display: "flex",
              gap: "15px",
              flexWrap: "wrap",
              marginTop: "20px",
            }}
          >
            <div
              style={{
                backgroundColor: "#dbeafe",
                padding: "20px",
                borderRadius: "10px",
                width: "180px",
              }}
            >
              <h3>Total Tasks</h3>
              <p>{dashboard.totalTasks}</p>
            </div>

            <div
              style={{
                backgroundColor: "#dcfce7",
                padding: "20px",
                borderRadius: "10px",
                width: "180px",
              }}
            >
              <h3>Completed</h3>
              <p>{dashboard.completedTasks}</p>
            </div>

            <div
              style={{
                backgroundColor: "#fef3c7",
                padding: "20px",
                borderRadius: "10px",
                width: "180px",
              }}
            >
              <h3>Pending</h3>
              <p>{dashboard.pendingTasks}</p>
            </div>

            <div
              style={{
                backgroundColor: "#fee2e2",
                padding: "20px",
                borderRadius: "10px",
                width: "180px",
              }}
            >
              <h3>Overdue</h3>
              <p>{dashboard.overdueTasks}</p>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "10px",
              marginTop: "30px",
              width: "400px",
            }}
          >
            <h2>Add Task</h2>

            <input
              type="text"
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{
                padding: "10px",
                width: "100%",
                marginBottom: "10px",
                boxSizing: "border-box",
              }}
            />

            <textarea
              placeholder="Task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{
                padding: "10px",
                width: "100%",
                marginBottom: "10px",
                boxSizing: "border-box",
              }}
            />

            <button
              onClick={addTask}
              style={{
                padding: "10px 20px",
                backgroundColor: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Add Task
            </button>
          </div>

          <h2 style={{ marginTop: "40px" }}>Tasks</h2>

          {tasks.map((task) => (
            <div
              key={task._id}
              style={{
                backgroundColor: "white",
                padding: "20px",
                borderRadius: "10px",
                marginTop: "15px",
                width: "500px",
                boxShadow: "0 0 10px rgba(0,0,0,0.1)",
              }}
            >
              <h3>{task.title}</h3>

              <p>{task.description}</p>

              <p>
                <strong>Status:</strong> {task.status}
              </p>

              <p>
                <strong>Priority:</strong> {task.priority}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;