import React, { useState } from 'react';
import { Card, Form, Button, InputGroup, Alert } from 'react-bootstrap';
import { RiLockPasswordLine } from 'react-icons/ri';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import BgImg from "../assets/bg3.png";

const ResetPasswordPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ password: '', confirm: '' });
  const [feedback, setFeedback] = useState({ message: '', error: '' });
  const [loading, setLoading] = useState(false);

  // Handle input change (scalable for more fields later)
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ message: '', error: '' });

    if (formData.password !== formData.confirm) {
      setFeedback({ message: '', error: 'Passwords do not match' });
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/reset-password/${token}`, {
        password: formData.password,
      });

      setFeedback({ message: 'Password updated successfully', error: '' });

      setTimeout(() => navigate('/'), 2000);
    } catch (err) {
      setFeedback({
        message: '',
        error: err.response?.data?.error || 'Failed to reset password',
      });
    } finally {
      setLoading(false);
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

      {/* Reset Password Card */}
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
          <Card.Title className="mb-3 fw-bold text-center fs-3">
            Reset Password
          </Card.Title>

          {/* Alerts */}
          {feedback.message && <Alert variant="success">{feedback.message}</Alert>}
          {feedback.error && <Alert variant="danger">{feedback.error}</Alert>}

          <Form onSubmit={handleSubmit}>
            {/* New Password */}
            <Form.Group className="mb-3">
              <Form.Label>New Password:</Form.Label>
              <InputGroup>
                <InputGroup.Text style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff' }}>
                  <RiLockPasswordLine size={18} />
                </InputGroup.Text>
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Enter new password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    color: '#ffffff',
                    border: 'none',
                  }}
                />
              </InputGroup>
            </Form.Group>

            {/* Confirm Password */}
            <Form.Group className="mb-3">
              <Form.Label>Confirm Password:</Form.Label>
              <InputGroup>
                <InputGroup.Text style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ffffff' }}>
                  <RiLockPasswordLine size={18} />
                </InputGroup.Text>
                <Form.Control
                  type="password"
                  name="confirm"
                  placeholder="Confirm new password"
                  value={formData.confirm}
                  onChange={handleChange}
                  required
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    color: '#ffffff',
                    border: 'none',
                  }}
                />
              </InputGroup>
            </Form.Group>

            {/* Submit */}
            <Button
              type="submit"
              variant="success"
              className="w-100 fw-bold"
              disabled={loading}
            >
              {loading ? 'Resetting...' : 'Reset Password'}
            </Button>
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

export default ResetPasswordPage;
