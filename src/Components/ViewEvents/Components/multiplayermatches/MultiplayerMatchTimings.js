import { Card, Col, Collapse, Row } from "antd";
import React, { useState } from "react";
import { FaCalendarAlt } from "react-icons/fa";
import { returnStartAndEndTime } from "../../../../utils/utilityFunctions";
import moment from "moment";
import { Breadcrumb } from "antd";
import useVariables from "../../../../common/hooks/useVariables";
import { Link, useParams } from "react-router-dom";

const { Panel } = Collapse;

function MultiplayerMatchTimings({ rounds }) {
  const { FLAG } = useVariables();
  const { id } = useParams();
  const [selectedRound, setSelectedRound] = useState(rounds?.length > 0 ? 0 : null);

  return (
    <>
      <h1 className="ceheading">Event Match Timings</h1>
      <Breadcrumb separator=">" style={{ padding: "0 0 2% 2.5%" }}>
        <Breadcrumb.Item>
          <Link to={`/${FLAG}`}>Home</Link>
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Link to={`/view/event/${id}`}>Event</Link>
        </Breadcrumb.Item>
        {rounds?.map((match, index) => {
          return (
            <Breadcrumb.Item
              status="active"
              key={match}
              className={selectedRound === index ? "activecrumb" : ""}
              onClick={() => setSelectedRound(index)}>
              <span style={{ cursor: "pointer" }}>
                {match?.[0]?.nameofRound ? match?.[0]?.nameofRound : `Round ${index + 1}`}
              </span>
            </Breadcrumb.Item>
          );
        })}
      </Breadcrumb>
      <Row className="p-5" justify="center" style={{ background: "white" }}>
        <Col xs={24} md={18} lg={20}>
          {/* selected round groups and matches */}
          {rounds?.[selectedRound]?.map((group, index) => {
            return (
              <Collapse key={index} defaultActiveKey={["1"]}>
                <Panel header={`Group ${group?.groupno + 1}`} key={index}>
                  {group?.matches?.map((match, matchIndex) => {
                    const regularMatch = match?.isFinalStanding !== true;
                    if (regularMatch) {
                      const time = returnStartAndEndTime(match?.time);
                      return (
                        <Card
                          title={`Match ${matchIndex + 1}`}
                          key={matchIndex}
                          style={{ margin: "15px 0px 0px 5px" }}>
                          <p style={{ fontSize: "12px", color: "red" }}>
                            <FaCalendarAlt />
                            <span style={{ fontWeight: "550", margin: "0 .3rem 0 .7rem" }}>
                              {match?.date && moment(match?.date).format("DD-MM-YYYY")}
                            </span>
                            <span style={{ color: "#129B30", fontWeight: "550" }}>
                              {time?.[0]} - {time?.[1]}
                            </span>
                          </p>
                        </Card>
                      );
                    }
                  })}
                </Panel>
              </Collapse>
            );
          })}
        </Col>
      </Row>
    </>
  );
}

export default MultiplayerMatchTimings;
