import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Header from "../../components/common/Header/Header";
import Footer from "../../components/common/Footer/Footer";
import { apiService } from "../../services/api";
import "./LoginPage.css";


export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If user is already logged in, redirect to home
    const user = localStorage.getItem('user');
    if (user) {
      navigate('/');
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await apiService.login(formData.email, formData.password);
      
      console.log('Login response:', response); // Debug log
      console.log('User data being stored:', response.data?.user); // Debug log
      
      if (response.status === 'success') {
        // Store user data in localStorage
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('token', response.data.token);
        
        // Navigate to home page
        navigate('/');
      } else {
        setError(response.message || 'Login failed. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

return (
<div className="login-wrapper">
<Header />

<div className="login-container">
<div className="login-left">
<img src="/images/loginpage.png" alt="Login Visual" />
</div>

<div className="login-right">
<h2 className="login-title">LOGIN</h2>

{error && <div className="error-message">{error}</div>}

<form className="login-form" onSubmit={handleSubmit}>
<input 
  type="text" 
  name="name"
  placeholder="Name" 
  value={formData.name}
  onChange={handleChange}
  required
/>
<input 
  type="text" 
  name="phone"
  placeholder="Phone No." 
  value={formData.phone}
  onChange={handleChange}
  required
/>
<input 
  type="email" 
  name="email"
  placeholder="Email Id" 
  value={formData.email}
  onChange={handleChange}
  required
/>
<input 
  type="password" 
  name="password"
  placeholder="Password" 
  value={formData.password}
  onChange={handleChange}
  required
/>

<button type="submit" className="login-btn" disabled={loading}>
  {loading ? 'Logging in...' : 'Log In'}
</button>
</form>

<p className="login-footer-text">
  Don't have an account? <Link to="/signup" className="login-link">Sign Up</Link>
</p>
</div>
</div>

<Footer />
</div>
);
}