import React from "react";
import { Rate, Row, Col } from "antd";

const RatingPanel = () => {
  return (
    <Row className="timelineAboutTop">
      <Col className="timelineAboutShadow" lg={24} sm={24} xs={24}>
        <h1 className="timelineAboutpadding">Rating</h1>
        <div className="timelinedesc">
          <Rate allowHalf defaultValue={2.5} />
        </div>
      </Col>
    </Row>
  );
};

export default RatingPanel;
