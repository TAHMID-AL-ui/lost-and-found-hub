import React, { useState, useEffect } from 'react';
import { Container, Row, Spinner, Alert, Button, Tabs, Tab } from 'react-bootstrap';
import axios from 'axios';
import ItemCard from '../components/ItemCard';

const MyReportsPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    const fetchMyItems = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('/api/items/my-items', {
          headers: {
            'x-auth-token': token
          }
        });
        setItems(res.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load your reports');
        setLoading(false);
      }
    };
    
    fetchMyItems();
  }, []);

  const filteredItems = activeTab === 'all' 
    ? items 
    : items.filter(item => item.status === activeTab);

  if (loading) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p>Loading your reports...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="my-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>My Reports</h2>
        <Button variant="primary" href="/report">+ Report New Item</Button>
      </div>
      
      <Tabs
        activeKey={activeTab}
        onSelect={(k) => setActiveTab(k)}
        className="mb-4"
      >
        <Tab eventKey="all" title="All Reports" />
        <Tab eventKey="Reported" title="Reported" />
        <Tab eventKey="Claimed" title="Claimed" />
        <Tab eventKey="Resolved" title="Resolved" />
      </Tabs>
      
      {items.length === 0 ? (
        <Alert variant="info">
          You haven't reported any items yet. <a href="/report">Report your first item</a>.
        </Alert>
      ) : filteredItems.length === 0 ? (
        <Alert variant="info">No items found in this category.</Alert>
      ) : (
        <Row>
          {filteredItems.map(item => (
            <ItemCard key={item._id} item={item} />
          ))}
        </Row>
      )}
    </Container>
  );
};

export default MyReportsPage;