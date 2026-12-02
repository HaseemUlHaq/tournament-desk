import { CaretRightOutlined } from "@ant-design/icons";
import { Collapse, Row, Col } from "antd";
import React from "react";
import PastEventCard from "../PastEventCard";

const { Panel } = Collapse;

const SponsorContractsAccordion = () => {
  return (
    <Collapse
      bordered={false}
      defaultActiveKey={["LocationAccordiant"]}
      expandIcon={({ isActive }) => <CaretRightOutlined rotate={isActive ? 90 : 0} />}
      className="site-collapse-custom-collapse  sideItem">
      <Panel header="Events History" key="Location" className="site-collapse-custom-panel">
        <Row className=" ">
          <Col span={24}>
            <PastEventCard />
            <PastEventCard />
            <PastEventCard />
          </Col>
          <Col span={24} style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
            {/* <Link
              to={
                linkTo ??
                `${
                  pathname.includes("player") ? "/player/eventhistory" : "/organizer/eventhistory"
                }`
              }
              style={{
                fontSize: "12px",
                color: "#0085FF",
                fontWeight: "600",
                cursor: "pointer"
              }}>
              Show More
            </Link> */}
          </Col>
        </Row>
      </Panel>
    </Collapse>
  );
};

export default SponsorContractsAccordion;
