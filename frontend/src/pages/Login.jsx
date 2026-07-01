import { useState } from "react";
import api from "../services/api";
import {useNavigate} from "react-router-dom";
import "../styles/Dashboard.css";

function Login() {
  const navigate=useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const formData = new URLSearchParams();
      formData.append("username", email);
      formData.append("password", password);

      const response = await api.post("/users/login", formData, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      // Console-la response-ah check panna
      console.log("Backend Response:", response.data);

      if (response.data && response.data.access_token) {
        localStorage.setItem("token", response.data.access_token);
        navigate("/dashboard");
      } else {
        alert("Backend data format error! Check console.");
      }

    } catch (error) {
      // Axios error detail-ah exact-ah alert-la kaata
      const errorMsg = error.response?.data?.detail || error.message;
      alert("Error: " + errorMsg);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <div
        /*style={{
          width: "350px",
          padding: "20px",
          background: "white",
          borderRadius: "10px",
          boxShadow: "0px 0px 10px gray",
        }}*/
       className="container"
      >
        <h2 style={{ textAlign: "center" }}>Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "10px",
          }}
        >
          Login
        </button>

        <button
        onClick={() => navigate("/register")}
        style={{width:"100%", marginTop:"10px"}}
        >
          Create New Account
        </button>

      </div>
    </div>
  );
}

export default Login;


/*import { useState } from "react";
import api from "../services/api"

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
  try {
    const formData = new URLSearchParams();
    formData.append("username", email);
    formData.append("password", password);

    const response = await api.post("/users/login", formData, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    localStorage.setItem("token", response.data.access_token);

    alert("Login Successful!");
  } catch (error) {
    alert("Invalid Email or Password");
  }
};

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f4f4f4",
      }}
    >
      <div
        style={{
          width: "350px",
          padding: "20px",
          background: "white",
          borderRadius: "10px",
          boxShadow: "0px 0px 10px gray",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <button
         onClick={handleLogin}
          style={{
            width: "100%",
            padding: "10px",
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;*/