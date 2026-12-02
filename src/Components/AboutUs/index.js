import React from "react";
import { Row, Col } from "antd";
import "./AboutContact.css";

const AboutUs = () => {
  return (
    <div className="page-container">
      <Row justify="center" className="section-margin-bottom">
        <Col xs={24} md={16} lg={12} className="centered-text">
          <h1 className="about-heading">About Tournament Desk</h1>
          <p className="about-description">
            Tournament Desk - Innovating the Future of Sports and Esports Community
          </p>
        </Col>
      </Row>

      <Row gutter={[40, 40]} className="section-margin-bottom">
        <Col xs={24} md={12}>
          <h2 className="subheading">Our Story</h2>
          <p className="story-text">
            Tournament Desk is a groundbreaking platform built to unify the entire sports and esports
            community under one digital roof. From passionate players and grassroots organizers to
            global sponsors and professional recruiters, Tournament Desk provides smart, seamless tools to
            connect, compete, and grow. Whether it&apos;s discovering tournaments, showcasing your
            performance, managing events, or endorsing talent, Tournament Desk makes it effortless. We
            believe every athlete deserves visibility, every event deserves reach, and every sponsor
            deserves real value. At Tournament Desk, we don&apos;t just support sports, we power the
            ecosystem behind it.
          </p>
        </Col>
        <Col xs={24} md={12}>
          <img className="homeimage" alt="img" width="95%" src="/images/homesports.png" />
        </Col>
      </Row>

    </div>
  );
};

export default AboutUs;
