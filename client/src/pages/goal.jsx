import React, { useState, useEffect, useContext } from 'react';
import Sidebar from '../components/Sidebar';
import { Container, Row, Col, Button, Card, ProgressBar, Modal, Form } from 'react-bootstrap';
import AuthContext from '../context/AuthContext';
import axios from 'axios';

const Goal = () => {
  const { token } = useContext(AuthContext);
  const [goals, setGoals] = useState([]);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [goalAmount, setGoalAmount] = useState('');
  const [targetDate, setTargetDate] = useState('');

  const handleOpen = () => setShowModal(true);
  const handleClose = () => {
    setShowModal(false);
    setTitle('');
    setGoalAmount('');
    setTargetDate('');
  };

  // Fetch goals
  useEffect(() => {
    if (!token) return;

    const fetchGoals = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/goals`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = Array.isArray(res.data) ? res.data : res.data.data || [];
        setGoals(data);
      } catch (err) {
        console.error('Failed to fetch goals:', err);
        setGoals([]);
      }
    };

    fetchGoals();
  }, [token]);

  // Window resize
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Save goal
  const handleSaveGoal = async () => {
    if (!title || !goalAmount || !targetDate) return;

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/goals`,
        { title, goalAmount, targetDate }, // ✅ FIXED here
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const newGoal = { ...res.data, saved: res.data.saved || 0 };
      setGoals(prev => [...prev, newGoal]);
      handleClose();
    } catch (err) {
      console.error('Failed to save goal:', err);
    }
  };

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
            <h2 className="fw-bold mb-1">Savings Goals</h2>
            <small className="d-block mb-2">Set and track your financial goals</small>
          </div>
          <Button variant="success" className="mb-2 mb-md-0" onClick={handleOpen}>
            + Add Goal
          </Button>
        </div>

        <Card className={cardMarginClass}>
          <Card.Body>
            {goals.length === 0 ? (
              <p>No goals found</p>
            ) : (
              goals.map(({ _id, title, saved, goalAmount, targetDate }) => {
                const percent = Math.min(100, Math.round((saved / goalAmount) * 100));
                return (
                  <Row key={_id} className="align-items-center mb-3">
                    <Col xs={12} md={3}>
                      <h5 className="mb-1">{title}</h5>
                      <small className="text-muted d-block">
                        Target date: {new Date(targetDate).toLocaleDateString()}
                      </small>
                    </Col>
                    <Col xs={12} md={9} className="d-flex flex-column justify-content-center mt-2 mt-md-0">
                      <div className="mb-2 d-flex justify-content-end">
                        <Button variant="outline-success" size="sm">Add Funds</Button>
                      </div>
                      <ProgressBar
                        now={percent}
                        variant="success"
                        style={{ height: '10px', borderRadius: '5px', marginBottom: '5px' }}
                      />
                      <small className="align-self-end">${saved}/{goalAmount} goal</small>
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
          <Modal.Title>Add New Goal</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Goal Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter goal title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Goal Amount</Form.Label>
              <Form.Control
                type="number"
                placeholder="Enter goal amount"
                value={goalAmount}
                onChange={(e) => setGoalAmount(e.target.value)}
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
              <Button variant="success" onClick={handleSaveGoal}>Save Goal</Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Goal;
