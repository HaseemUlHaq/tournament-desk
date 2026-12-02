import React from "react";
import { Image, Col, Row } from "antd";

const FourImage = ({ setVisible }) => {
  return (
    <Row>
      <Col lg={12} sm={12} xs={12} md={12} style={{ padding: "5px" }}>
        <Image
          width="100%"
          height="200px"
          className="timelineimage"
          src="/images/eventpic.png"
          preview={{ visible: false }}
          onClick={() => setVisible(true)}
        />
      </Col>
      <Col lg={12} sm={12} xs={12} md={12} style={{ padding: "5px" }}>
        <Image
          width="100%"
          height="200px"
          className="timelineimage"
          src="/images/eventpic.png"
          preview={{ visible: false }}
          onClick={() => setVisible(true)}
        />
      </Col>

      <Col lg={12} sm={12} xs={12} md={12} style={{ padding: "5px" }}>
        <Image
          width="100%"
          height="200px"
          className="timelineimage"
          src="/images/eventpic.png"
          preview={{ visible: false }}
          onClick={() => setVisible(true)}
        />
      </Col>
      <Col lg={12} sm={12} xs={12} md={12} style={{ padding: "5px" }} className="pluspic">
        <Image
          width="100%"
          height="200px"
          className="timelineimagefour"
          src="/images/eventpic.png"
          preview={{ visible: false }}
          onClick={() => setVisible(true)}
        />

        <div className="timelineimageText">+4</div>
      </Col>
    </Row>
  );
};

export default FourImage;
