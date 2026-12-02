import { Col, DatePicker, Form, Select, Switch, TimePicker, Space } from "antd";
import moment from "moment";
import React from "react";
import { Info } from "../../../../../../../common/Alerts/Message";
import { GAMES_MODES } from "../../../../../../../Config/helpers/constants";
const { Option } = Select;

// NOT USED ANYMORE
const RightRow = ({
  state,
  setdob,
  dob,
  onSelect,
  valbtime,
  message,
  noofMatches,
  setnoofMatches,
  noOfKoGroups,
  valstartingtime,
  // setvalstartingtime,
  setNoOfKoGroups,
  timeforonematch,
  setTimeforonematch,
  noOfTeamsFromEGroups,
  wantParrallelMatches,
  setNoOfTeamsFromEGroups,
  setwantParrallelMatches,
  istrankpoints,
  setistrankpoints,
  lastrankpoints,
  setlastrankpoints,
  killpoints,
  setkillpoints
}) => {
  const handleChange = (value, variable) => {
    if (value === undefined) return;
    if (variable === "group") {
      if (noOfKoGroups === 0) {
        return setNoOfKoGroups(1);
      } else {
        setNoOfTeamsFromEGroups();
        return setNoOfKoGroups(value);
      }
    } else {
      if (noOfTeamsFromEGroups === 0) {
        return setNoOfTeamsFromEGroups(1);
      } else {
        return setNoOfTeamsFromEGroups(value);
      }
    }
  };

  const condition = state?.typeofmatch === GAMES_MODES.multi;
  // no of register teams without wildCards
  const noOfRegisteredTeams = state?.registerteams?.filter((team) => !team?.wildCard)?.length;
  const condition3 = noOfRegisteredTeams / noOfKoGroups;
  const averageNoOfTeamsInGroup =
    noOfKoGroups > 1 ? Math.floor(noOfRegisteredTeams / noOfKoGroups) : noOfRegisteredTeams;

  return (
    <Col lg={12} md={12} sm={24} xs={24} className="ceinputformpadding">
      <Form
        style={{ gap: "5%" }}
        name="basic"
        labelCol={{ span: 24 }}
        wrapperCol={{ span: 24 }}
        initialValues={{ remember: true }}
        autoComplete="off">
        <label className="boldlabel" style={{ fontSize: "17px" }}>
          {/* parralel Matches */}
          Do you want parallel matches?
          <Switch
            style={{ marginLeft: "5px" }}
            checked={wantParrallelMatches}
            onChange={() => setwantParrallelMatches((e) => !e)}
          />
        </label>
        <Form.Item
          style={{ display: wantParrallelMatches ? "block" : "none" }}
          className="profileItems halfwidth">
          <Select
            className="ceinputfieldnos"
            title="parralelMatches"
            style={{ minWidth: "200px", maxWidth: "200px" }}
            bordered={true}
            defaultValue={1}
            onSelect={onSelect}>
            {Array(10)
              .fill(null)
              .map((_, i) => (
                <Option value={i + 1} key={`parralelMatches${i}`}>
                  {i + 1}
                </Option>
              ))}
          </Select>
        </Form.Item>
      </Form>
      <Form
        style={{ display: "flex", gap: "8%", marginTop: "30px" }}
        name="basic"
        labelCol={{ span: 24 }}
        wrapperCol={{ span: 24 }}
        initialValues={{ remember: true }}
        autoComplete="off">
        <Form.Item className="halfwidth profileItems">
          <label className="boldlabel">No of Matches</label>
          <Select
            value={noofMatches}
            placeholder="1,2,3,4,..."
            style={{ minWidth: "200px" }}
            allowClear
            onChange={(e) => setnoofMatches(e)}
            onClear={() => {
              setnoofMatches(1);
            }}
            options={Array.from({ length: 7 }, (_, i) => {
              const condition = i > 0;
              return condition ? { label: i, value: i } : null;
            }).filter((e) => e)}
          />
        </Form.Item>
      </Form>
      <Form
        style={{ display: "flex", gap: "8%" }}
        name="basic"
        labelCol={{ span: 24 }}
        wrapperCol={{ span: 24 }}
        initialValues={{ remember: true }}
        autoComplete="off">
        <Form.Item
          help={
            valstartingtime === "error"
              ? `playing hours from starting time should not exceed 24 hours`
              : ""
          }
          hasFeedback
          validateStatus={valstartingtime}
          className="profileItems">
          <label className="boldlabel">Starting Time of First Match</label>
          <Space>
            <DatePicker
              showSecond={false}
              disabledDate={(current) => {
                return (
                  current < moment(state?.startDate).startOf("day") ||
                  current > moment(state?.endDate).startOf("day") ||
                  current < moment().startOf("day")
                );
              }}
              format="YYYY-MM-DD"
              onChange={(e, o) => {
                if (dob?.[1]) {
                  setdob([o, dob?.[1]]);
                } else {
                  setdob([o, "23:59"]);
                }
              }}
            />
            <TimePicker
              renderExtraFooter={() => "Hour :  Min"}
              format={"HH:mm"}
              disabled={!dob?.[0]}
              showNow={false}
              inputReadOnly
              onChange={(e, i) => {
                let a = String(i).split(":");
                if (a[0] === "00" && a[1] === "00") {
                  Info("Time can't be 00:00");
                } else {
                  setdob([dob?.[0], i]);
                }
              }}
            />
          </Space>
        </Form.Item>
      </Form>
      <Form.Item
        help={valbtime === "error" ? message : null}
        hasFeedback
        required
        validateStatus={valbtime}
        className="halfwidth profileItems">
        <label className="boldlabel">Time Required for one Match</label>
        <TimePicker
          renderExtraFooter={() => "Hour :  Min"}
          format={"HH:mm"}
          showNow={false}
          inputReadOnly
          value={timeforonematch ? moment(timeforonematch, "HH:mm") : undefined}
          className="mt8"
          onChange={(e, i) => {
            let a = String(i).split(":");
            if (a[0] === "00" && a[1] === "00") {
              Info("Time can't be 00:00");
              setTimeforonematch(null);
            } else setTimeforonematch(i);
          }}
        />
      </Form.Item>
      {condition ? (
        <Form.Item required className="halfwidth profileItems">
          <label className="boldlabel">
            {state?.typeofmatch === GAMES_MODES.multi
              ? "No. of Groups"
              : "No. of Groups for Group Stages"}
          </label>

          <Select
            value={noOfKoGroups || 1}
            placeholder=" 1,2,3,4...."
            style={{ minWidth: "200px", maxWidth: "200px" }}
            allowClear
            onChange={(e) => handleChange(e, "group")}
            onClear={() => {
              console.log("cleared");
              setNoOfKoGroups();
            }}
            options={Array.from({ length: noOfRegisteredTeams / 2 }, (_, i) => {
              const condition = i > 0;
              return condition ? { label: i, value: i } : null;
            }).filter((e) => e)}
          />
          <label className="mb-2 boldlabel">
            Total no of Teams in current round: {noOfRegisteredTeams}
          </label>
          <label className="mb-2 boldlabel">
            Average no of Teams in each group: {averageNoOfTeamsInGroup}
          </label>
        </Form.Item>
      ) : null}

      {condition ? (
        <Form.Item required className="halfwidth profileItems">
          <label className="boldlabel">No. of teams moving from each group</label>
          <Select
            value={noOfTeamsFromEGroups}
            placeholder={"1,2,3,4,...."}
            style={{ minWidth: "200px", maxWidth: "200px" }}
            allowClear
            onChange={handleChange}
            onClear={() => {
              setNoOfTeamsFromEGroups();
            }}
            options={Array.from({ length: condition3 }, (_, i) => {
              return i > 0 && { label: i, value: i };
            }).filter((e) => e)}
          />
        </Form.Item>
      ) : null}
      <Form
        style={{
          display: "flex",
          gap: "8%",
          marginTop: "0px",
          position: "relative"
        }}
        name="basic"
        labelCol={{ span: 24 }}
        wrapperCol={{ span: 24 }}
        initialValues={{ remember: true }}
        autoComplete="off">
        <Form.Item
          style={{ position: "absolute", width: "100%", margin: "0px" }}
          hasFeedback
          required
        />
        <Form.Item className="profileItems">
          <label className="boldlabel">kill points</label>
          <Select
            className="ceinputfieldnos selectSmaller"
            bordered={true}
            onSelect={(e) => setkillpoints(e)}
            value={killpoints}>
            {Array(50)
              .fill(null)
              .map((_, i) => (
                <Option value={i + 1} key={`killpoints${i + 1}`}>
                  {i + 1}
                </Option>
              ))}
          </Select>
        </Form.Item>
        <Form.Item className="profileItems">
          <label className="boldlabel">Points for 1st rank</label>
          <Select
            className="ceinputfieldnos selectSmaller"
            bordered={true}
            onSelect={(e) => setistrankpoints(e)}
            value={istrankpoints}>
            {Array(51)
              .fill(null)
              .map((_, i) => (
                <Option value={i} key={`1strankpoints${i}`}>
                  {i}
                </Option>
              ))}
          </Select>
        </Form.Item>
        <Form.Item className="profileItems">
          <label className="boldlabel">Points for Last rank</label>
          <Select
            className="ceinputfieldnos selectSmaller"
            bordered={true}
            onSelect={(e) => setlastrankpoints(e)}
            value={lastrankpoints}>
            {Array(51)
              .fill(null)
              .map((_, i) => (
                <Option value={i} key={`lastrankpoints${i}`}>
                  {i}
                </Option>
              ))}
          </Select>
        </Form.Item>
      </Form>
    </Col>
  );
};

export default RightRow;
