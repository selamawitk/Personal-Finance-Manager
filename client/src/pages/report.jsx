import React, { useState, useEffect, useContext } from 'react';
import Sidebar from '../components/Sidebar';
import { Container, Button, Card, Row, Col } from 'react-bootstrap';
import DoughnutChart from '../components/DoughnutChart';
import BarChart from '../components/BarChart';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const Report = () => {
  const { token } = useContext(AuthContext);
  const [view, setView] = useState('income'); 
  const [transactions, setTransactions] = useState([]);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    if (!token) return;

    const fetchTransactions = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/transaction`, { // singular 'transaction'
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = Array.isArray(res.data) ? res.data : res.data.data || [];
        setTransactions(data);
      } catch (err) {
        console.error('Failed to fetch transactions:', err);
        setTransactions([]);
      }
    };

    fetchTransactions();
  }, [token]);

  // Update window width on resize
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Filter data for charts
  const incomeExpensesData = transactions.filter(tx => tx.type === 'income' || tx.type === 'expense');
  const categoryData = transactions.filter(tx => tx.category);

  // Responsive container style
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
        <h2 className="fw-bold mb-0">Report</h2>
        <small className="mb-3 d-block">Analyze your financial data with detailed report</small>

        {/* View Switch Buttons */}
        <Row className="mb-3">
          <Col xs={12} md="auto" className="mb-2 mb-md-0">
            <Button
              className="w-100"
              variant={view === 'income' ? 'success' : 'outline-success'}
              onClick={() => setView('income')}
            >
              Income & Expenses
            </Button>
          </Col>
          <Col xs={12} md="auto" className="mb-2 mb-md-0">
            <Button
              className="w-100"
              variant={view === 'category' ? 'success' : 'outline-success'}
              onClick={() => setView('category')}
            >
              Category
            </Button>
          </Col>
        </Row>

        {/* Charts */}
        {view === 'category' && (
          <Card className={windowWidth < 768 ? 'mb-3' : ''}>
            <Card.Body>
              <Card.Title className="fw-bold fs-4">Spending by Category</Card.Title>
              <small className="mb-2 d-block">See where your money is going</small>
              {categoryData.length === 0 ? (
                <p>No category data found</p>
              ) : (
                <DoughnutChart data={categoryData} />
              )}
            </Card.Body>
          </Card>
        )}

        {view === 'income' && (
          <Card className={windowWidth < 768 ? 'mb-3' : ''}>
            <Card.Body>
              <Card.Title className="fw-bold fs-4">Income vs Expense</Card.Title>
              <small className="mb-2 d-block">Compare your income and expense</small>
              {incomeExpensesData.length === 0 ? (
                <p>No income or expense data found</p>
              ) : (
                <BarChart data={incomeExpensesData} />
              )}
            </Card.Body>
          </Card>
        )}
      </Container>
    </>
  );
};

export default Report;
