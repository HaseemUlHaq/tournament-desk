import { Col, Row } from "antd";
import React, { Fragment } from "react";
import RequestCard from "../cards/RequestCard";

const RequestPanel = ({ panel, setpanel }) => {
  return (
    <Fragment>
      <Row>
        {panel?.members.map(
          (e, i) =>
            e.active !== true && (
              <Col key={i} lg={8} md={8} sm={12} xs={24}>
                <RequestCard
                  panel={e}
                  setpanel={setpanel}
                  memberParent={panel?._id}
                  parent={panel}
                />
              </Col>
            )
        )}
      </Row>
    </Fragment>
  );
};

export default RequestPanel;
