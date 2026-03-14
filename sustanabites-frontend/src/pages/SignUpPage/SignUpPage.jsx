import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/common/Header/Header";
import Footer from "../../components/common/Footer/Footer";
import { apiService } from "../../services/api";
import "./SignUpPage.css";
import { Link } from "react-router-dom";


export default function Signup() {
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

    console.log('=== SIGNUP FORM DATA ===');
    console.log('Form data being sent:', formData);
    console.log('Phone in form data:', formData.phone);

    try {
      const response = await apiService.signup(formData);
      
      console.log('=== SIGNUP RESPONSE ===');
      console.log('Full response:', response);
      console.log('Response status:', response.status);
      console.log('User data:', response.data?.user);
      console.log('Phone in response:', response.data?.user?.phone);
      
      if (response.status === 'success') {
        // Store user data in localStorage
        const userData = response.data.user;
        console.log('=== STORING TO LOCALSTORAGE ===');
        console.log('User object being stored:', userData);
        console.log('Phone being stored:', userData.phone);
        
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', response.data.token);
        
        // Verify what was stored
        const stored = JSON.parse(localStorage.getItem('user'));
        console.log('=== VERIFICATION ===');
        console.log('Retrieved from localStorage:', stored);
        console.log('Phone in localStorage:', stored.phone);
        
        // Navigate to home page
        navigate('/');
      } else {
        setError(response.message || 'Signup failed. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error('Signup error:', err);
    } finally {
      setLoading(false);
    }
  };

return (
<div className="signup-wrapper">
<Header />


<div className="signup-container">
{/* Left Image */}
<div className="signup-left">
<img src="/images/signuppage.png" alt="Signup Visual" />
</div>


{/* Right Form */}
<div className="signup-right">
<h2 className="signup-title">SIGN UP</h2>

{error && <div className="error-message">{error}</div>}

<form className="signup-form" onSubmit={handleSubmit}>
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

<button type="submit" className="signup-btn" disabled={loading}>
  {loading ? 'Signing Up...' : 'Sign Up'}
</button>
</form>


<p className="signup-footer-text">
Already have an account? <Link to="/login" className="signup-link">Login</Link>
</p>
</div>
</div>


<Footer />
</div>
);
}