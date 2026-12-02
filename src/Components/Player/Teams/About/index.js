import React, { Fragment } from "react";
import { Row } from "antd";
import { SideBar } from "../../../../common/sidebar";

function TimeLineAbout() {
  return (
    <Fragment>
      <Row className="rowPadding">
        <SideBar description ratingPanel about location other big />
      </Row>
    </Fragment>
  );
}

export default TimeLineAbout;
