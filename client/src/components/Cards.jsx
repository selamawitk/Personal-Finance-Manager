import React from 'react'
import { Row, Col, Card } from 'react-bootstrap'
const Cards = () => {
  return (
    <>
    <Row className='mb-4'>
      <Col md={3}>
      <Card>
        <Card.Body>
          <Card.Title>Total Balance</Card.Title>
          <h3>$11,460.00</h3>
          <small className="text-success">+$1,845 from last month</small>
        </Card.Body>
      </Card>
      </Col>
      <Col md={3}>
      <Card>
        <Card.Body>
          <Card.Title>Income</Card.Title>
          <h3>$4,885.00</h3>
          <small className="text-success">+14.5% from last month</small>
        </Card.Body>
      </Card>
      </Col>
      <Col md={3}>
      <Card>
        <Card.Body>
          <Card.Title>Expenses</Card.Title>
          <h3>$6,160.00</h3>
          <small className="text-danger">-8.2% from last month</small>
        </Card.Body>
      </Card>
      </Col>
      <Col md={3}>
      <Card>
        <Card.Body>
          <Card.Title>Savings Rate</Card.Title>
          <h3>56.7%</h3>
          <small className="text-success">+5.5% from last month</small>
        </Card.Body>
      </Card>
      </Col>
    </Row>

      
    </>
  )
}

export default Cards
