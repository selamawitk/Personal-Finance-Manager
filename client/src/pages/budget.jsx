import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { Container, Row, Col, Button, Card, ProgressBar, Modal, Form } from 'react-bootstrap';
import axios from 'axios';

const Budget = () => {
  const [budgets, setBudgets] = useState([]);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [limit, setLimit] = useState('');
  const [category, setCategory] = useState('');
  const [targetDate, setTargetDate] = useState('');

  const token = localStorage.getItem('token');

  // Open/close modal
  const handleOpen = () => setShowModal(true);
  const handleClose = () => {
    setShowModal(false);
    setTitle('');
    setLimit('');
    setCategory('');
    setTargetDate('');
  };

  // Fetch budgets from backend
  useEffect(() => {
    if (!token) return;

    const fetchBudgets = async () => {
      try {
        const res = await axios.get('/api/budgets', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = Array.isArray(res.data) ? res.data : res.data.data || [];
        setBudgets(data);
      } catch (err) {
        console.error('Failed to fetch budgets:', err);
        setBudgets([]);
      }
    };

    fetchBudgets();
  }, [token]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Save new budget
  const handleSaveBudget = async () => {
    if (!title || !limit || !category || !targetDate) return;

    try {
      const res = await axios.post(
        '/api/budgets',
        { title, limit, category, targetDate },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const newBudget = { ...res.data, saved: res.data.saved || 0 };
      setBudgets(prev => [...prev, newBudget]);
      handleClose();
    } catch (err) {
      console.error('Failed to save budget:', err);
    }
  };

  // Container style for sidebar responsiveness
  const containerStyle = {
    padding: '20px',
    marginLeft: windowWidth >= 768 ? '250px' : '0',
    width: windowWidth >= 768 ? 'calc(100vw - 250px)' : '100%',
    overflowX: 'hidden',
    transition: 'margin-left 0.3s, width 0.3s',
  };

  const cardMarginClass = windowWidth < 768 ? 'mb-3' : '';

  return (
    <>
      <Sidebar />
      <Container fluid style={containerStyle}>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-3">
          <div>
            <h2 className="fw-bold mb-0 mt-0">Budget</h2>
            <small className="mb-3 d-block">Set and track your monthly spending limit</small>
          </div>
          <div>
            <Button variant="success" onClick={handleOpen}>+ Add Budget</Button>
          </div>
        </div>

        <Card className={cardMarginClass}>
          <Card.Body>
            <Card.Title className="fw-bold fs-4 mb-2">Monthly Budget</Card.Title>
            <small className="mb-3 d-block">Track your spending against category budgets</small>

            {budgets.length === 0 ? (
              <p>No budgets found</p>
            ) : (
              budgets.map(({ _id, title, saved, limit, category, targetDate }) => {
                const percent = Math.min(100, Math.round((saved / limit) * 100));
                return (
                  <Row key={_id} className="align-items-center mb-3">
                    <Col xs={12} md={6}>
                      <h5 className="mb-1">{title}</h5>
                      <small className="text-muted mb-0">
                        Category: {category} | Target date: {new Date(targetDate).toLocaleDateString()}
                      </small>
                    </Col>
                    <Col xs={12} md={6} className="d-flex flex-column justify-content-center mt-2 mt-md-0">
                      <small className="align-self-end">${saved}/{limit}</small>
                      <ProgressBar
                        now={percent}
                        variant="success"
                        style={{ height: '10px', borderRadius: '5px', marginBottom: '5px' }}
                      />
                      <small className="align-self-start">{percent}% used</small>
                    </Col>
                  </Row>
                );
              })
            )}
          </Card.Body>
        </Card>
      </Container>

      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add New Budget</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Budget Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter budget title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Budget Limit</Form.Label>
              <Form.Control
                type="number"
                placeholder="Enter limit amount"
                value={limit}
                onChange={(e) => setLimit(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter category (e.g., Food, Rent)"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Target Date</Form.Label>
              <Form.Control
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                required
              />
            </Form.Group>

            <div className="d-flex justify-content-end">
              <Button variant="secondary" onClick={handleClose} className="me-2">Cancel</Button>
              <Button variant="success" onClick={handleSaveBudget}>Save Budget</Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Budget;
