import React, { Fragment } from "react";
import EventTimelineCard from "./Cards/EventTimelineCard";
import { Row } from "antd";

const Discussion = () => {
  return (
    <Fragment>
      <Row className="midpadding sideItem">
        <h1 style={{ fontWeight: "600", paddingTop: "6%" }}>Discussions</h1>
        <EventTimelineCard />
        <EventTimelineCard />
        <EventTimelineCard />
      </Row>
    </Fragment>
  );
};

export default Discussion;
