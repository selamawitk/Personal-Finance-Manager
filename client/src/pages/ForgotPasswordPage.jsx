import React, { useState } from 'react';
import { Button, Form, Card, InputGroup, Alert } from 'react-bootstrap';
import { HiOutlineMail } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import axios from 'axios';
import BgImg from "../assets/bg3.png";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/forgot-password`, { email });
      setMessage(res.data.message || 'Verification email sent! Check your inbox.');
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong.');
    }
  };

  return (
    <div className='d-flex flex-column justify-content-center align-items-center vh-100 position-relative'>

      <div className='w-100 d-flex justify-content-start p-3 position-absolute top-0 start-0 z-3'>
        <Link 
          to='/' 
          className='btn'
          style={{
            border: '2px solid #1b4332',
            borderRadius: '8px',
            padding: '6px 12px',
            fontWeight: '500',
            backgroundColor: '#1b4332',
            color: '#fff',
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

      {/* Dark Overlay */}
      <div
        className='position-absolute top-0 start-0 w-100 h-100'
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)', zIndex: 0 }}
      ></div>

      {/* Forgot Password Card */}
      <Card 
        style={{
          width: "400px",
          zIndex: 2,
          background: "linear-gradient(135deg, #1b4332, #081c15)",
          color: "#ffffff",
          borderRadius: "15px",
        }}
        className='shadow-lg p-4'
      >
        <Card.Body>
          <Card.Title className='mb-4 text-center fw-bold fs-3'>Forgot Password</Card.Title>

          {message && <Alert variant="success">{message}</Alert>}
          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <InputGroup>
                <InputGroup.Text style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff' }}>
                  <HiOutlineMail size={18} />
                </InputGroup.Text>
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{ 
                    background: 'rgba(255,255,255,0.05)', 
                    color: '#ffffff', 
                    border: 'none' 
                  }}
                />
              </InputGroup>
            </Form.Group>

            <Button variant="success" type="submit" className="w-100 fw-bold">Submit</Button>

            <p className='text-center mt-3'>
              Remember Password?{' '}
              <Link to='/' className='fw-bold text-success' style={{ textDecoration:'none' }}>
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
  );
};

export default ForgotPasswordPage;
