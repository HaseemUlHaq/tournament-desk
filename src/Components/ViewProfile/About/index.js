import React, { Fragment } from "react";
import { Row } from "antd";
import { SideBar } from "../../../common/sidebar";

function ViewProfileAbout() {
  return (
    <Fragment>
      <Row className="rowPadding">
        <SideBar description location about big />
      </Row>
    </Fragment>
  );
}

export default ViewProfileAbout;
