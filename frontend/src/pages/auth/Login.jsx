import React, { useState } from "react"; 
import "../../styles/Auth.css"; 
import { useNavigate } from "react-router-dom";
import authApi from '../../apis/authApi';

export function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate=useNavigate();
  const [loading, setLoading ] = useState(false);
  const [error, setError ] = useState(false);
  

  const handleLogin=async(e)=>{ 
    e.preventDefault();
    setLoading(true);
    setError(null);
    console.log("Hi i am login welcome")
    try {
      const data = await authApi.login({ username, password });
      console.log('Login successful:', data);
      console.log('Login successful:', data.data);
      // Assuming 'data' contains a token, save it
      localStorage.setItem('authToken', data.data.token);
      // authContextLogin(data.token, data.user); // Update global auth state
      // navigate('/tasks'); // Redirect to tasks page or dashboard
      navigate("/workspace-dashboard");
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1 className="heading-XL">Login</h1>
        <form className="auth-form">
          <label htmlFor="login-email">Username</label>
          <input
            id="login-email"
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            placeholder="Enter your username"
            required
          />
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
          <button type="submit" className="create-btn" onClick={handleLogin}>Login</button>
        </form>
        <div className="auth-switch">
          <span>Don't have an account?</span>
          <a href="/signup">Sign up</a>
        </div>
      </div>
    </div>
  );
}