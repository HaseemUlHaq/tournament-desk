import React from "react";
import { Row } from "antd";
import { SideBar } from "../../../../common/sidebar";
function index() {
  return (
    <Row className="rowPadding">
      <SideBar description location big about awards={false} />
    </Row>
  );
}

export default index;
