import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { Container, Button, Card, Row, Col, Modal, Form } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const TransactionPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [transactionType, setTransactionType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleOpen = () => setShowModal(true);

  const handleClose = () => {
    setShowModal(false);
    setTransactionType('expense');
    setAmount('');
    setDescription('');
    setCategory('');
    setDate('');
  };

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    const fetchTransactions = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/transaction', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const txArray = Array.isArray(res.data) ? res.data : res.data.data || [];
        setTransactions(txArray);
      } catch (err) {
        console.error(err);
        if (err.response && err.response.status === 401) {
          localStorage.removeItem('token');
          navigate('/login');
        }
        setTransactions([]);
      }
    };
    fetchTransactions();
  }, [token, navigate]);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSaveTransaction = async () => {
    if (!amount || !description || !category || !date) return;
    try {
      const res = await axios.post('http://localhost:5000/api/transaction', {
        type: transactionType,
        amount,
        description,
        category,
        date
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTransactions(prev => [...prev, res.data]);
      handleClose();
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    }
  };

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
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-3">
          <div>
            <h2 className="fw-bold mb-0">Transactions</h2>
            <small className="mb-3 d-block">View and manage your financial transactions</small>
          </div>
          <div>
            <Button variant="success" onClick={handleOpen}>+ Add Transaction</Button>
          </div>
        </div>

        <Card>
          <Card.Body>
            <Card.Title className="fw-bold fs-4 mb-2">All Transactions</Card.Title>
            <small className="mb-3 d-block">A complete history of your activities</small>
            {transactions.length === 0 && <p>No transactions found</p>}
            {transactions.map(tx => (
              <Card className="mb-2" key={tx._id}>
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center">
                    <Card.Title className="fw-bold mb-0">{tx.description}</Card.Title>
                    <small>${tx.amount}</small>
                  </div>
                  <small>{new Date(tx.date).toLocaleDateString()}</small>
                </Card.Body>
              </Card>
            ))}
          </Card.Body>
        </Card>
      </Container>

      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add New Transaction</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row className="mb-3">
              <Col xs={6}>
                <Form.Check
                  type="radio"
                  label="Expense"
                  name="transactionType"
                  value="expense"
                  checked={transactionType === 'expense'}
                  onChange={(e) => setTransactionType(e.target.value)}
                />
              </Col>
              <Col xs={6}>
                <Form.Check
                  type="radio"
                  label="Income"
                  name="transactionType"
                  value="income"
                  checked={transactionType === 'income'}
                  onChange={(e) => setTransactionType(e.target.value)}
                />
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Amount</Form.Label>
              <Form.Control
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter description"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Select value={category} onChange={(e) => setCategory(e.target.value)} required>
                <option value="">Select category</option>
                <option value="Housing">Housing</option>
                <option value="Food">Food</option>
                <option value="Transportation">Transportation</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Utilities">Utilities</option>
                <option value="Other">Other</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Date</Form.Label>
              <Form.Control
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </Form.Group>

            <div className="d-flex justify-content-end">
              <Button variant="secondary" onClick={handleClose} className="me-2">
                Cancel
              </Button>
              <Button variant="success" onClick={handleSaveTransaction}>
                Save Transaction
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default TransactionPage;
