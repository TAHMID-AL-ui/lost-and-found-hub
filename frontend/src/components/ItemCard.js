import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { FaMapMarkerAlt, FaCalendarAlt, FaUser } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ItemCard = ({ item }) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'Found': return 'success';
      case 'Claimed': return 'warning';
      case 'Resolved': return 'success';
      default: return 'secondary';
    }
  };

  return (
    <div className="col-md-4 mb-4">
      <Card className="h-100">
        {item.image && (
          <Card.Img 
            variant="top" 
            src={item.image} 
            alt={item.name}
            style={{ height: '200px', objectFit: 'cover' }}
          />
        )}
        <Card.Body className="d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start">
            <Card.Title>{item.name}</Card.Title>
            <Badge bg={getStatusColor(item.status)}>{item.status}</Badge>
          </div>
          
          <Card.Text className="text-muted">{item.description}</Card.Text>
          
          <div className="mt-auto">
            <div className="d-flex align-items-center mb-2 text-muted">
              <FaMapMarkerAlt className="me-2" />
              <small>{item.location}</small>
            </div>
            
            <div className="d-flex justify-content-between align-items-center">
              <small className="text-muted">
                <FaCalendarAlt className="me-1" />
                {new Date(item.date).toLocaleDateString()}
              </small>
              
              <Button 
                as={Link} 
                to={`/item/${item._id}`} 
                variant="outline-primary" 
                size="sm"
              >
                Details
              </Button>
            </div>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default ItemCard;