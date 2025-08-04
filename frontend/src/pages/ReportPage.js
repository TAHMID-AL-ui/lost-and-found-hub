import React, { useState } from 'react';
import { Form, Button, Container, Alert, Spinner } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ReportPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'lost',
    location: '',
    image: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const formData = new FormData();
    formData.append('image', file);
    
    try {
      setLoading(true);
      const res = await axios.post('/api/uploads', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setFormData(prev => ({ ...prev, image: res.data.imageUrl }));
      setLoading(false);
    } catch (err) {
      setError('Failed to upload image');
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      await axios.post('/api/items', formData, {
        headers: {
          'x-auth-token': token
        }
      });
      
      setSuccess('Item reported successfully!');
      setFormData({
        name: '',
        description: '',
        category: 'lost',
        location: '',
        image: ''
      });
      
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to report item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="my-4">
      <h2 className="mb-4">Report a {formData.category === 'lost' ? 'Lost' : 'Found'} Item</h2>
      
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}
      
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Item Name</Form.Label>
          <Form.Control 
            type="text" 
            name="name" 
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter item name"
          />
        </Form.Group>
        
        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control 
            as="textarea" 
            rows={3}
            name="description" 
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the item (color, brand, distinguishing features)"
          />
        </Form.Group>
        
        <div className="row mb-3">
          <div className="col-md-6">
            <Form.Group>
              <Form.Label>Category</Form.Label>
              <Form.Select 
                name="category" 
                value={formData.category}
                onChange={handleChange}
              >
                <option value="lost">I Lost This Item</option>
                <option value="found">I Found This Item</option>
              </Form.Select>
            </Form.Group>
          </div>
          
          <div className="col-md-6">
            <Form.Group>
              <Form.Label>Location</Form.Label>
              <Form.Control 
                type="text" 
                name="location" 
                value={formData.location}
                onChange={handleChange}
                required
                placeholder="Where did you lose/find it?"
              />
            </Form.Group>
          </div>
        </div>
        
        <Form.Group className="mb-4">
          <Form.Label>Upload Image (Optional)</Form.Label>
          <Form.Control 
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            disabled={loading}
          />
          {formData.image && (
            <div className="mt-2">
              <img 
                src={formData.image} 
                alt="Preview" 
                style={{ maxWidth: '200px', maxHeight: '200px' }} 
                className="img-thumbnail"
              />
            </div>
          )}
        </Form.Group>
        
        <Button 
          variant="primary" 
          type="submit" 
          disabled={loading}
        >
          {loading ? (
            <>
              <Spinner
                as="span"
                animation="border"
                size="sm"
                role="status"
                aria-hidden="true"
              />
              <span className="ms-2">Reporting...</span>
            </>
          ) : (
            `Report ${formData.category === 'lost' ? 'Lost' : 'Found'} Item`
          )}
        </Button>
      </Form>
    </Container>
  );
};

export default ReportPage;