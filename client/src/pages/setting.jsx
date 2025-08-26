import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Container, Button, Card, Row, Col, Form } from 'react-bootstrap';
import axios from 'axios';

const Setting = () => {
  const navigate = useNavigate();
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const token = localStorage.getItem('token');

  const [darkMode, setDarkMode] = useState(JSON.parse(localStorage.getItem('darkMode')) || false);
  const [animations, setAnimations] = useState(JSON.parse(localStorage.getItem('animations')) || true);
  const [budgetAlert, setBudgetAlert] = useState(JSON.parse(localStorage.getItem('budgetAlert')) || false);
  const [paymentReminders, setPaymentReminders] = useState(JSON.parse(localStorage.getItem('paymentReminders')) || false);
  const [currency, setCurrency] = useState(localStorage.getItem('currency') || 'USD');

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    localStorage.setItem('animations', JSON.stringify(animations));
    localStorage.setItem('budgetAlert', JSON.stringify(budgetAlert));
    localStorage.setItem('paymentReminders', JSON.stringify(paymentReminders));
    localStorage.setItem('currency', currency);
    document.body.className = darkMode ? 'dark-theme' : 'light-theme';
  }, [darkMode, animations, budgetAlert, paymentReminders, currency]);

  const updateSettingBackend = async (key, value) => {
    try {
      await axios.put(`${import.meta.env.VITE_API_URL}/api/settings`, { [key]: value }, { headers: { Authorization: `Bearer ${token}` } });
    } catch {
      console.warn(`Failed to update ${key}`);
    }
  };

  const handleDarkModeToggle = () => setDarkMode(prev => !prev);
  const handleAnimationsToggle = () => setAnimations(prev => !prev);
  const handleBudgetAlertToggle = (e) => {
    setBudgetAlert(e.target.checked);
    updateSettingBackend('budgetAlert', e.target.checked);
  };
  const handlePaymentRemindersToggle = (e) => {
    setPaymentReminders(e.target.checked);
    updateSettingBackend('paymentReminders', e.target.checked);
  };
  const handleCurrencyChange = (e) => {
    setCurrency(e.target.value);
    updateSettingBackend('currency', e.target.value);
  };

  const handleLogout = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/logout`, {}, { headers: { Authorization: `Bearer ${token}` } });
    } catch {
      console.warn('Logout failed');
    } finally {
      localStorage.removeItem('token');
      navigate('/');
    }
  };

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const containerStyle = {
    padding: '20px',
    marginLeft: windowWidth >= 768 ? '250px' : '0',
    width: windowWidth >= 768 ? 'calc(100vw - 250px)' : '100%',
    overflowX: 'hidden',
    transition: 'margin-left 0.3s, width 0.3s'
  };

  return (
    <>
      <Sidebar />
      <Container fluid style={containerStyle}>
        <div className='d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-3'>
          <div>
            <h2 className="fw-bold mb-0 mt-0">Settings</h2>
            <small className="d-block">Customize your app experience and preferences</small>
          </div>
          <Button variant="danger" className='mt-2 mt-md-0' onClick={handleLogout}>Logout</Button>
        </div>

        <Row className='mb-3'>
          <Col xs={12} md={6} className={windowWidth < 768 ? 'mb-3' : ''}>
            <Card>
              <Card.Body>
                <Card.Title className="fw-bold fs-4 mb-3">Appearance</Card.Title>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <p className='fw-bold mb-0'>Theme</p>
                    <small>Light / Dark mode</small>
                  </div>
                  <Form.Check type="switch" id="theme-switch" checked={darkMode} onChange={handleDarkModeToggle} label={darkMode ? '🌙' : '☀️'} />
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <p className='fw-bold mb-0'>Animations</p>
                    <small>Enable or disable animations</small>
                  </div>
                  <Form.Check type="switch" id="animation-switch" checked={animations} onChange={handleAnimationsToggle} label={animations ? 'On' : 'Off'} />
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col xs={12} md={6} className={windowWidth < 768 ? 'mb-3' : ''}> 
            <Card>
              <Card.Body>
                <Card.Title className="fw-bold fs-4 mb-3">Notifications</Card.Title>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <div>
                    <p className='fw-bold mb-0'>Budget Alert</p>
                    <small>Get notified when you're close to budget limit</small>
                  </div>
                  <Form.Check type="switch" id="budget-alert" checked={budgetAlert} onChange={handleBudgetAlertToggle} />
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <p className='fw-bold mb-0'>Payment Reminders</p>
                    <small>Receive reminders for upcoming payments</small>
                  </div>
                  <Form.Check type="switch" id="payment-reminders" checked={paymentReminders} onChange={handlePaymentRemindersToggle} />
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row>
          <Col xs={12} md={6} className={windowWidth < 768 ? 'mb-3' : ''}>
            <Card>
              <Card.Body>
                <Card.Title className="fw-bold fs-4">Currency</Card.Title>
                <small className="mb-2 d-block">Set your preferred currency</small>
                <Form.Select value={currency} onChange={handleCurrencyChange}>
                  <option value="USD">USD - $</option>
                  <option value="EUR">EUR - €</option>
                  <option value="ETB">ETB - Br</option>
                </Form.Select>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Setting;
