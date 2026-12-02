import { Col, Form, Select } from "antd";
import React from "react";
import { useLocation } from "react-router-dom";
const { Option } = Select;

// NOT USED ANYMORE
const LeftRow = ({
  onSelect,
  valbtime,
  noOfKoGroups,
  valtime,
  Timeforonematch,
  minteams,
  setminteams,
  maxteams,
  setmaxteams
}) => {
  const { state } = useLocation();
  const teamsingroupscouldbe =
    parseInt(state?.registerteams?.length / (noOfKoGroups || 1)) + 3 || 1;
  let message = "max playing time could be (" + Timeforonematch + ")";
  let messageb = "Both Match and break time should not exceed Playing Time";

  return (
    <Col lg={12} md={12} sm={24} xs={24} className="ceinputformpadding">
      <label className="boldlabel" style={{ fontSize: "17px" }}>
        Number of play hours each day
      </label>
      <Form
        style={{
          display: "flex",
          gap: "8%",
          marginTop: "35px",
          position: "relative"
        }}
        name="basic"
        labelCol={{ span: 24 }}
        wrapperCol={{ span: 24 }}
        initialValues={{ remember: true }}
        autoComplete="off">
        <Form.Item
          style={{ position: "absolute", width: "100%", bottom: "0px" }}
          help={valtime === "error" ? message : null}
          hasFeedback
          required
          validateStatus={valtime}
        />
        <Form.Item className="profileItems">
          <label className="boldlabel">Hours</label>
          <Select
            className="ceinputfieldnos selectSmaller"
            title="Hours"
            bordered={true}
            onSelect={onSelect}>
            {Array(24)
              .fill(null)
              .map((_, i) => (
                <Option value={i < 10 ? "0" + (i + 1) : `${i + 1}`} key={`playingHours${i + 1}`}>
                  {i + 1}
                </Option>
              ))}
          </Select>
        </Form.Item>
        <Form.Item className="profileItems">
          <label className="boldlabel">Minutes</label>
          <Select
            className="ceinputfieldnos selectSmaller"
            title="Minutes"
            bordered={true}
            onSelect={onSelect}>
            {Array(60)
              .fill(null)
              .map((_, i) => (
                <Option value={i < 10 ? "0" + i : i} key={`playingMinutes${i}`}>
                  {i}
                </Option>
              ))}
          </Select>
        </Form.Item>
      </Form>
      <br />
      <label className="boldlabel" style={{ fontSize: "17px" }}>
        Break between each match
      </label>
      <Form
        style={{
          display: "flex",
          gap: "8%",
          marginTop: "30px",
          position: "relative"
        }}
        name="basic"
        labelCol={{ span: 24 }}
        wrapperCol={{ span: 24 }}
        initialValues={{ remember: true }}
        autoComplete="off">
        <Form.Item
          style={{ position: "absolute", width: "100%", bottom: "0px" }}
          help={valbtime === "error" ? messageb : null}
          hasFeedback
          required
          validateStatus={valbtime}
        />
        <Form.Item className="profileItems">
          <label className="boldlabel">Hours</label>
          <Select
            className="ceinputfieldnos selectSmaller"
            title="Hours"
            bordered={true}
            onSelect={onSelect}>
            {Array(25)
              .fill(null)
              .map((_, i) => (
                <Option value={i} key={`breakHours${i}`}>
                  {i}
                </Option>
              ))}
          </Select>
        </Form.Item>
        <Form.Item className="profileItems">
          <label className="boldlabel">Minutes</label>
          <Select
            className="ceinputfieldnos selectSmaller"
            title="Minutes"
            bordered={true}
            onSelect={onSelect}>
            {Array(60)
              .fill(null)
              .map((_, i) => (
                <Option value={i} key={`breakMinutes${i}`}>
                  {i}
                </Option>
              ))}
          </Select>
        </Form.Item>
      </Form>

      <label className="boldlabel" style={{ fontSize: "17px" }}>
        Minimum and Maximum teams in groups
      </label>
      <Form
        style={{
          gap: "8%",
          marginTop: "30px",
          position: "relative",
          display: "flex"
        }}
        name="basic"
        labelCol={{ span: 24 }}
        wrapperCol={{ span: 24 }}
        initialValues={{ remember: true }}
        autoComplete="off">
        <Form.Item
          style={{ position: "absolute", width: "100%", bottom: "0px" }}
          help={valbtime === "error" ? messageb : null}
          hasFeedback
          required
          validateStatus={valbtime}
        />
        <Form.Item className="profileItems">
          <label className="boldlabel">Minimum</label>
          <Select
            className="ceinputfieldnos selectSmaller"
            title="minimumteams"
            bordered={true}
            value={minteams}
            onSelect={(e) => {
              console.log(e);
              setminteams(e);
            }}>
            {Array(teamsingroupscouldbe)
              .fill(null)
              .map((_, i) => (
                <Option value={i} key={`minimumteams${i}`}>
                  {i}
                </Option>
              ))}
          </Select>
        </Form.Item>
        <Form.Item className="profileItems">
          <label className="boldlabel">Maximum</label>
          <Select
            className="ceinputfieldnos selectSmaller"
            title="Maximumteams"
            bordered={true}
            value={maxteams}
            onSelect={(e) => {
              console.log(e);
              setmaxteams(e);
            }}>
            {Array(teamsingroupscouldbe)
              .fill(null)
              .map((_, i) => (
                <Option value={i} key={`Maximumteams${i}`}>
                  {i}
                </Option>
              ))}
          </Select>
        </Form.Item>
      </Form>
    </Col>
  );
};

export default LeftRow;
