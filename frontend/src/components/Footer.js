import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer mt-auto py-4 bg-light">
      <Container>
        <Row>
          <Col md={6}>
            <h5>Lost & Found Hub</h5>
            <p className="text-muted">
              Helping people reunite with their lost items since 2023
            </p>
          </Col>
          <Col md={3}>
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/">Home</a></li>
              <li><a href="/report">Report Item</a></li>
              <li><a href="/my-reports">My Reports</a></li>
            </ul>
          </Col>
          <Col md={3}>
            <h5>Contact</h5>
            <ul className="list-unstyled">
              <li>Email: help@lostfoundhub.com</li>
              <li>Phone: (123) 456-7890</li>
            </ul>
          </Col>
        </Row>
        <hr />
        <Row>
          <Col className="text-center text-muted">
            <p>
              Made with <FaHeart className="text-danger" /> by Lost & Found Team
            </p>
            <p>&copy; {new Date().getFullYear()} Lost & Found Hub. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;