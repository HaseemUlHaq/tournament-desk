import React, { Fragment } from "react";
import { Col, Row } from "antd";
import Discussion from "./Discussion";

const EventHome = ({ event, id }) => {
  return (
    <Fragment>
      <Row className="rowPadding" justify="center">
        <Col
          xs={{ span: 24, order: 3 }}
          sm={{ span: 24, order: 3 }}
          md={{ span: 24, order: 3 }}
          lg={{ span: 15, order: 2 }}>
          {Object.keys(event).length > 0 && <Discussion event={event} eventId={id} />}
        </Col>
      </Row>
    </Fragment>
  );
};

export default EventHome;
