import React, { useState, useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import { Form, Button, Row, Col } from 'react-bootstrap';

const TransactionForm = () => {
  const { add } = useContext(TransactionContext);

  const [form, setForm] = useState({
    amount: '',
    type: 'income',
    category: '',
    date: '',
    note: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!form.amount || Number(form.amount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    if (!form.category.trim()) {
      alert('Please enter a category');
      return;
    }
    if (!form.date) {
      alert('Please select a date');
      return;
    }

    // Add transaction via context
    add(form);

    // Reset form but keep type as income
    setForm({ amount: '', type: form.type, category: '', date: '', note: '' });
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Row className="mb-2">
        <Col xs={12} md={6}>
          <Form.Group>
            <Form.Label>Amount</Form.Label>
            <Form.Control
              type="number"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              placeholder="Enter amount"
              required
            />
          </Form.Group>
        </Col>

        <Col xs={12} md={6}>
          <Form.Group>
            <Form.Label>Type</Form.Label>
            <Form.Select name="type" value={form.type} onChange={handleChange}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mb-2">
        <Form.Label>Category</Form.Label>
        <Form.Control
          type="text"
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Enter category"
          required
        />
      </Form.Group>

      <Row className="mb-2">
        <Col xs={12} md={6}>
          <Form.Group>
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>

        <Col xs={12} md={6}>
          <Form.Group>
            <Form.Label>Note (Optional)</Form.Label>
            <Form.Control
              type="text"
              name="note"
              value={form.note}
              onChange={handleChange}
              placeholder="Enter note"
            />
          </Form.Group>
        </Col>
      </Row>

      <div className="text-end">
        <Button type="submit" className="mt-2 bg-success">
          Add Transaction
        </Button>
      </div>
    </Form>
  );
};

export default TransactionForm;
