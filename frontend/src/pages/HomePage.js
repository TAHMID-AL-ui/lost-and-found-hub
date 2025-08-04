import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Spinner, Alert } from 'react-bootstrap';
import ItemCard from '../components/ItemCard';
import SearchFilter from '../components/SearchFilter';

const HomePage = () => {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await axios.get('/api/items');
        setItems(res.data);
        setFilteredItems(res.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load items');
        setLoading(false);
      }
    };
    
    fetchItems();
  }, []);

  const handleSearch = (searchTerm) => {
    if (!searchTerm) {
      setFilteredItems(items);
      return;
    }
    
    const filtered = items.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    
    setFilteredItems(filtered);
  };

  const handleCategoryChange = (category) => {
    if (category === 'all') {
      setFilteredItems(items);
      return;
    }
    
    const filtered = items.filter(item => item.category === category);
    setFilteredItems(filtered);
  };

  if (loading) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p>Loading items...</p>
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
    <Container>
      <h1 className="my-4">Lost & Found Hub</h1>
      <p className="lead mb-4">
        Find your lost items or help others find theirs. Browse our database of lost and found items.
      </p>
      
      <SearchFilter 
        onSearch={handleSearch} 
        onCategoryChange={handleCategoryChange} 
      />
      
      {filteredItems.length === 0 ? (
        <Alert variant="info">No items found. Try a different search.</Alert>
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

export default HomePage;