import React, { useState } from "react";
import "../style/form.scss";
import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
import { useAuth } from "../hooks/useAuth";

const Login = () => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     axios
//       .post(
//         "http://localhost:3000/api/auth/login",
//         {
//           username,
//           password,
//         },
//         {
//           withCredentials: true,
//         },
//       )
//       .then((res) => {
//         console.log(res.data);
//       });
//   };

const {user ,handleLogin, loading} = useAuth()
const [username, setUsername] = useState("")
const [password, setPassword] = useState("")

const navigate = useNavigate()

const handleSubmit = async (e) => {
    e.preventDefault()
   await handleLogin(username, password)
  
   console.log("login successfully");
    navigate("/")
   
}

if(loading) {
    return <h1>Loading...</h1>
}

  return (
    <main>
      <div className="form-container">
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            onInput={(e) => {
              setUsername(e.target.value);
            }}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            onInput={(e) => {
              setPassword(e.target.value);
            }}
          />
          <button type="submit">Login</button>
        </form>
        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </main>
  );
};

export default Login;
