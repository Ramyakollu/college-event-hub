import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminAPI from "../../api/adminApi";

function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await AdminAPI.post("/admin/login", loginData);

      if (response.data.success) {
        // Save login status
        localStorage.setItem("adminLoggedIn", "true");

        alert("Login Successful!");

        navigate("/admin");
      }

    } catch (error) {
      alert("Invalid Username or Password");
      console.error(error);
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>Admin Login</h1>

        <p>Sign in to manage college events.</p>

        <form onSubmit={handleSubmit}>

          <div className="input-group">

            <label>Username</label>

            <input
              type="text"
              name="username"
              placeholder="Enter username"
              value={loginData.username}
              onChange={handleChange}
              required
            />

          </div>

          <div className="input-group">

            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={loginData.password}
              onChange={handleChange}
              required
            />

          </div>

          <button type="submit" className="login-btn">
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;