import React from "react";
import { Image, Col, Row } from "antd";

const ThreeImage = () => {
  return (
    <Row>
      <Col lg={12} sm={12} xs={12} md={12} style={{ padding: "5px" }}>
        <Image width="100%" height="200px" className="timelineimage" src="/images/eventpic.png" />
      </Col>
      <Col lg={12} sm={12} xs={12} md={12} style={{ padding: "5px" }}>
        <Image width="100%" height="200px" className="timelineimage" src="/images/eventpic.png" />
      </Col>
      <Col lg={24} sm={24} xs={24} md={24} style={{ padding: "5px" }}>
        <Image width="100%" height="200px" className="timelineimage" src="/images/eventpic.png" />
      </Col>
    </Row>
  );
};

export default ThreeImage;
