import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import BgImg from '../assets/bg3.png';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: `url(${BgImg}) center/cover no-repeat`,
        textAlign: 'center',
        padding: '20px'
      }}
    >
      <Container className="d-flex flex-column justify-content-center flex-grow-1" style={{ marginTop: '-40px' }}>
        <h1 className="text-light fw-bold display-3 mb-3">
          Welcome to Your Finance Manager
        </h1>
        <p className="text-light fs-5 mb-4">
          Track, manage, and optimize your income, expenses, and savings effortlessly.
        </p>
        <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
          <Button
            variant="success"
            size="lg"
            onClick={() => navigate('/login')}
          >
            Get Started
          </Button>
          <Button
            variant="outline-light"
            size="lg"
            onClick={() => navigate('/login')}
          >
            Learn More
          </Button>
        </div>
      </Container>

      <footer className="text-light text-center mt-4 mb-2">
        <p className="fs-6 mb-0">
          © {new Date().getFullYear()} FinanceManager. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default HomePage;
