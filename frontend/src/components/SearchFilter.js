import React, { useState } from 'react';
import { Form, InputGroup, Button } from 'react-bootstrap';
import { FaSearch } from 'react-icons/fa';

const SearchFilter = ({ onSearch, onCategoryChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  const handleCategoryChange = (e) => {
    const selectedCategory = e.target.value;
    setCategory(selectedCategory);
    onCategoryChange(selectedCategory);
  };

  return (
    <div className="mb-4">
      <Form onSubmit={handleSubmit}>
        <InputGroup>
          <Form.Control
            type="text"
            placeholder="Search items by name or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Button variant="primary" type="submit">
            <FaSearch />
          </Button>
        </InputGroup>
      </Form>
      
      <div className="mt-3 d-flex flex-wrap gap-2">
        <Button 
          variant={category === 'all' ? 'primary' : 'outline-primary'}
          onClick={() => handleCategoryChange({ target: { value: 'all' }})}
        >
          All Items
        </Button>
        <Button 
          variant={category === 'lost' ? 'danger' : 'outline-danger'}
          onClick={() => handleCategoryChange({ target: { value: 'lost' }})}
        >
          Lost Items
        </Button>
        <Button 
          variant={category === 'found' ? 'success' : 'outline-success'}
          onClick={() => handleCategoryChange({ target: { value: 'found' }})}
        >
          Found Items
        </Button>
      </div>
    </div>
  );
};

export default SearchFilter;