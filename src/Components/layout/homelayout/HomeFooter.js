import React from "react";
import { Col, Row } from "antd";
import { Link } from "react-router-dom"; // Add this import for navigation
import Container from "../../../common/Container/Container";
import "../../../styles/layoutCss/footer.css";

const HomeFooter = () => {
  return (
    <Container>
      <Row gutter={[32, 32]} justify="space-between">
        <Col xs={24} sm={12} md={6} lg={6}>
          <p className="heading">Tournament Desk</p>
        </Col>

        <Col xs={24} sm={12} md={6} lg={6}>
          <p className="iconShow">Company</p>
          <Link to="/" className="textColor footer-link">
            Home
          </Link>
          <Link to="/about-us" className="textColor footer-link">
            About Us
          </Link>
          <Link to="/contact-us" className="textColor footer-link">
            Contact Us
          </Link>
        </Col>
      </Row>
    </Container>
  );
};

export default HomeFooter;
