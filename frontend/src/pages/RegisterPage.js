import React, { useState } from 'react';
import { Form, Button, Container, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    try {
      setLoading(true);
      await axios.post('/api/auth/register', {
        username: formData.username,
        password: formData.password
      });
      
      setSuccess(true);
      setError('');
      
      // Automatically redirect after successful registration
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Username may be taken.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="my-5" style={{ maxWidth: '500px' }}>
      <div className="text-center mb-4">
        <h2>Create an Account</h2>
        <p className="text-muted">Start reporting lost and found items</p>
      </div>
      
      {error && <Alert variant="danger">{error}</Alert>}
      {success && (
        <Alert variant="success">
          Registration successful! Redirecting to login...
        </Alert>
      )}
      
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Username</Form.Label>
          <Form.Control 
            type="text" 
            name="username" 
            value={formData.username}
            onChange={handleChange}
            required
            placeholder="Choose a username"
          />
        </Form.Group>
        
        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control 
            type="password" 
            name="password" 
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="Create a password"
          />
        </Form.Group>
        
        <Form.Group className="mb-3">
          <Form.Label>Confirm Password</Form.Label>
          <Form.Control 
            type="password" 
            name="confirmPassword" 
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            placeholder="Confirm your password"
          />
        </Form.Group>
        
        <div className="d-grid mb-3">
          <Button 
            variant="primary" 
            type="submit" 
            disabled={loading || success}
          >
            {loading ? 'Registering...' : 'Register'}
          </Button>
        </div>
        
        <div className="text-center">
          <p className="text-muted">
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </div>
      </Form>
    </Container>
  );
};

export default RegisterPage;