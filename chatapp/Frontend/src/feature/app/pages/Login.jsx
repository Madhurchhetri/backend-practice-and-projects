import { useState } from "react";
import { API } from "../service/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [data, setData] = useState({});
  const nav = useNavigate();

  const handleLogin = async () => {
    const res = await API.post("/auth/login", data);

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    nav("/chat");
  };

  return (
    <div>
      <h2>Login</h2>

      <input placeholder="Email"
        onChange={(e)=>setData({...data, email:e.target.value})} />

      <input type="password" placeholder="Password"
        onChange={(e)=>setData({...data, password:e.target.value})} />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}