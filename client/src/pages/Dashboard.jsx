import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import DoughnutChart from '../components/DoughnutChart';
import Cards from '../components/Cards';
import BarChart from '../components/BarChart';
import { Container, Button, Card, Row, Col } from 'react-bootstrap';
import { FaSun, FaMoon } from 'react-icons/fa';
import axios from 'axios';
import SettingsContext from '../context/SettingsContext';

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const { darkMode, setDarkMode } = useContext(SettingsContext);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchTransactions = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/transaction', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setTransactions(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error(err);
        if (err.response && err.response.status === 401) {
          localStorage.removeItem('token');
          navigate('/login');
        }
      }
    };

    fetchTransactions();
  }, [navigate]);

  const containerStyle = {
    marginLeft: windowWidth >= 768 ? '250px' : '0',
    width: windowWidth >= 768 ? 'calc(100vw - 265px)' : '100%',
    transition: 'margin-left 0.3s, width 0.3s'
  };

  const cardMarginClass = windowWidth < 992 ? 'mb-3' : '';

  return (
    <>
      <Sidebar />
      <Container fluid className="py-3" style={containerStyle}>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
          <h2 className="mb-2 mb-md-0">Dashboard</h2>
          <div className="d-flex align-items-center gap-2">
            <Button 
              variant={darkMode ? 'dark' : 'light'} 
              onClick={() => setDarkMode(!darkMode)}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', padding: 0 }}
            >
              {darkMode ? <FaSun color="#ffc107"/> : <FaMoon color="#0d6efd" />}
            </Button>
            <Button
              variant="success"
              onClick={() => navigate('/transaction')}
            >
              + Add Transaction
            </Button>
          </div>
        </div>

        <div className={cardMarginClass}>
          <Cards data={transactions} />
        </div>

        <Row className="mt-4">
          <Col xs={12} md={8} className={cardMarginClass}>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>Financial Overview</Card.Title>
                <BarChart data={transactions} />
              </Card.Body>
            </Card>
          </Col>

          <Col xs={12} md={4} className={cardMarginClass}>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>Expenses by Category</Card.Title>
                <DoughnutChart data={transactions} />
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Dashboard;
