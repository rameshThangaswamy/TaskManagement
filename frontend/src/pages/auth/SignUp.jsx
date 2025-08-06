import React, { useState } from "react";
import "../../styles/Auth.css"; 
import authApi from '../../apis/authApi';
 

export function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setName] = useState("");
  const [loading, setLoading ] = useState(false);
  const [error, setError ] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const userData = { username, email, password };
      const response = await authApi.signup(userData);
      console.log('Signup successful:', response);
      alert('Signup successful! Please log in.');
      // You could redirect the user to the login page here
      // const navigate = useNavigate();
      // navigate('/login');
    } catch (err) {
      // The `authApi` function throws the error, so we catch it here
      const errorMessage = err.response?.data?.message || 'Signup failed. Please try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1 className="heading-XL">Sign Up</h1>
        <form className="auth-form">
          <label htmlFor="signup-name">Name</label>
          <input
            id="signup-name"
            type="text"
            value={username}
            onChange={e => setName(e.target.value)}
            placeholder="Enter your name"
            required
          />
          <label htmlFor="signup-email">Email</label>
          <input
            id="signup-email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
          <label htmlFor="signup-password">Password</label>
          <input
            id="signup-password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
          <button type="submit" className="create-btn" onClick={handleSubmit}>Sign Up</button>
        </form>
        <div className="auth-switch">
          <span>Already have an account?</span>
          <a href="/login">Login</a>
        </div>
      </div>
    </div>
  );
}
