import React, { useState } from 'react';
import { HiOutlineMail } from 'react-icons/hi';
import { RiLockPasswordLine } from 'react-icons/ri';
import { FaEye, FaEyeSlash, FaUser } from 'react-icons/fa';
import { Card, Form, Button, InputGroup } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios';
import BgImg from "../assets/bg3.png";

const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/signup`, form);
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className='d-flex flex-column justify-content-center align-items-center vh-100 position-relative'>

      {/* Back to Home button */}
      <div className='w-100 d-flex justify-content-start p-3 position-absolute top-0 start-0 z-3'>
        <Link 
          to='/' 
          className='btn'
          style={{
            border: '2px solid #1b4332', 
            color: '#fff', 
            backgroundColor: '#1b4332', 
            borderRadius: '8px', 
            padding: '6px 12px', 
            fontWeight: '500',
            transition: 'all 0.3s',
          }}
          onMouseOver={e => { 
            e.target.style.backgroundColor = 'transparent'; 
            e.target.style.color = '#1b4332'; 
          }}
          onMouseOut={e => { 
            e.target.style.backgroundColor = '#1b4332'; 
            e.target.style.color = '#fff'; 
          }}
        >
          ← Back to Home
        </Link>
      </div>

      {/* Dark overlay */}
      <div
        className='position-absolute top-0 start-0 w-100 h-100'
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)', zIndex: 0 }}
      ></div>

      {/* Signup Card */}
      <Card 
        style={{
          width: "400px",
          zIndex: 2,
          background: "linear-gradient(135deg, #1b4332, #081c15)",
          color: "#ffffff",
          borderRadius: "15px",
          marginTop:"10px",
          marginBottom: "10px",
        }}
        className='shadow-lg p-4'
      >
        <Card.Body>
          <Card.Title className='text-center fw-bold fs-3 mb-4'>Sign Up</Card.Title>
          <Form onSubmit={handleSubmit}>

            {/* Name */}
            <Form.Group className='mb-3 input-with-icon'>
              <Form.Label>Full Name</Form.Label>
              <InputGroup>
                <InputGroup.Text style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff' }}>
                  <FaUser size={18} />
                </InputGroup.Text>
                <Form.Control
                  type='text'
                  name='name'
                  value={form.name}
                  onChange={handleChange}
                  placeholder='Enter name'
                  required
                  style={{ background: 'rgba(255,255,255,0.05)', color: '#ffffff', border: 'none' }}
                />
              </InputGroup>
            </Form.Group>

            {/* Email */}
            <Form.Group className='mb-3 input-with-icon'>
              <Form.Label>Email</Form.Label>
              <InputGroup>
                <InputGroup.Text style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff' }}>
                  <HiOutlineMail size={18} />
                </InputGroup.Text>
                <Form.Control
                  type='email'
                  name='email'
                  value={form.email}
                  onChange={handleChange}
                  placeholder='Enter email'
                  required
                  style={{ background: 'rgba(255,255,255,0.05)', color: '#ffffff', border: 'none' }}
                />
              </InputGroup>
            </Form.Group>

            {/* Password */}
            <Form.Group className='mb-3 input-with-icon'>
              <Form.Label>Password</Form.Label>
              <InputGroup>
                <InputGroup.Text style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff' }}>
                  <RiLockPasswordLine size={18} />
                </InputGroup.Text>
                <Form.Control
                  type={showPassword ? "text" : "password"}
                  name='password'
                  value={form.password}
                  onChange={handleChange}
                  placeholder='Enter password'
                  required
                  style={{ background: 'rgba(255,255,255,0.05)', color: '#ffffff', border: 'none' }}
                />
                <InputGroup.Text 
                  style={{ cursor: "pointer", background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff' }}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                </InputGroup.Text>
              </InputGroup>
            </Form.Group>

            {/* Confirm Password */}
            <Form.Group className='mb-3 input-with-icon'>
              <Form.Label>Confirm Password</Form.Label>
              <InputGroup>
                <InputGroup.Text style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff' }}>
                  <RiLockPasswordLine size={18} />
                </InputGroup.Text>
                <Form.Control
                  type={showConfirmPassword ? "text" : "password"}
                  name='confirmPassword'
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder='Confirm password'
                  required
                  style={{ background: 'rgba(255,255,255,0.05)', color: '#ffffff', border: 'none' }}
                />
                <InputGroup.Text 
                  style={{ cursor: "pointer", background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff' }}
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                </InputGroup.Text>
              </InputGroup>
            </Form.Group>

            {error && <div className="text-danger mb-2">{error}</div>}

            <Button variant='success' type='submit' className='w-100 fw-bold'>Sign Up</Button>

            <p className='text-center mt-3'>
              Already have an account?{' '}
              <Link to='/login' className="fw-bold text-success" style={{ textDecoration: "none" }}>
                Login
              </Link>
            </p>
          </Form>
        </Card.Body>
      </Card>

      {/* Background Image */}
      <img 
        src={BgImg} 
        alt="Background" 
        className='position-absolute bottom-0 start-50 translate-middle-x w-100' 
        style={{ zIndex: -1, objectFit: 'cover', height: '100%' }}
      />
    </div>
  )
}

export default SignupPage;
