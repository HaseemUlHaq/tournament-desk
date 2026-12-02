import { Col, DatePicker, Form, Select, Switch, TimePicker, Space } from "antd";
import { Info } from "../../../../../../../../common/Alerts/Message";
import moment from "moment";
import React, { useRef, useMemo } from "react";
import { useSelector } from "react-redux";

const { Option } = Select;

// NOT USED ANYMORE
const RightRow = ({
  dob,
  setdob,
  onSelect,
  valbtime,
  message,
  noofMatches,
  setnoofMatches,
  noOfKoGroups,
  valstartingtime,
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
  setkillpoints,
  wildCard,
  wildCardData
}) => {
  const Matches = useSelector((state) => state.matches.matches);
  const roundvariables = useSelector((state) => state.matches?.roundvariables);
  const currentroundvariables = roundvariables[Matches?.currentround];
  const selectedWildCardData = useMemo(() => wildCardData?.find((card) => card?._id === wildCard));

  const currentround = Matches?.rounds[Matches?.currentround];

  let teamslen = 0;
  let qteamslen = 0;
  currentround?.forEach((e) => {
    const ele = e;
    ele?.matches[0]?.table?.forEach((table, i) => {
      if (i < currentroundvariables?.qualifyingteams) {
        qteamslen++;
      }
      teamslen++;
    });
  });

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

  const condition3 = qteamslen / noOfKoGroups;

  const ref1 = useRef();
  const ref2 = useRef();
  const ref4 = useRef();
  const ref5 = useRef();
  const ref6 = useRef();
  const ref7 = useRef();
  const ref8 = useRef();
  const ref9 = useRef();

  // qteamslen + no of slots in selected wild card
  const teamsGoingToNextRound =
    selectedWildCardData?.noOfSlots > 0
      ? qteamslen + Number(selectedWildCardData?.noOfSlots)
      : qteamslen;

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
          <div ref={ref1}>
            <Select
              className="ceinputfieldnos"
              title="parralelMatches"
              style={{ minWidth: "200px", maxWidth: "200px" }}
              bordered={true}
              defaultValue={1}
              onSelect={onSelect}
              getPopupContainer={() => ref1.current}>
              {Array(10)
                .fill(null)
                .map((_, i) => (
                  <Option value={i + 1} key={`parralelMatches${i}`}>
                    {i + 1}
                  </Option>
                ))}
            </Select>
          </div>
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
          <div ref={ref2}>
            <Select
              value={noofMatches}
              placeholder="1,2,3,4,..."
              style={{ minWidth: "200px" }}
              allowClear
              onChange={(e) => setnoofMatches(e)}
              getPopupContainer={() => ref2.current}
              onClear={() => {
                setnoofMatches(1);
              }}
              options={Array.from({ length: 7 }, (_, i) => {
                const condition = i > 0;
                return condition ? { label: i, value: i } : null;
              }).filter((e) => e)}
            />
          </div>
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
                  // current > moment(currentroundvariables?.startfirstmatch).startOf("day") ||
                  current < moment(currentroundvariables?.endDate?.split(" ")[0]).endOf("day")
                  // ||
                  // current < moment().startOf("day")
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
          {/* <div ref={ref3}>
            <DatePicker
              showTime
              showSecond={false}
              getPopupContainer={() => ref3.current}
              disabledDate={(current) => {
                return (
                  // current > moment(currentroundvariables?.startfirstmatch).startOf("day") ||
                  current < moment(currentroundvariables?.endDate?.split(" ")[0]).endOf("day")
                  // ||
                  // current < moment().startOf("day")
                );
              }}
              format="YYYY-MM-DD HH:mm"
              onChange={(e, o) => {
                setdob(o);
                console.log(o);
              }}
            />
          </div> */}
        </Form.Item>
      </Form>
      <Form.Item
        help={valbtime === "error" ? message : null}
        hasFeedback
        required
        validateStatus={valbtime}
        className="halfwidth profileItems">
        <label className="boldlabel">Time Required for one Match</label>
        <div ref={ref4}>
          <TimePicker
            format={"HH:mm"}
            showNow={false}
            inputReadOnly
            getPopupContainer={() => ref4.current}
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
        </div>
      </Form.Item>
      <Form.Item required className="halfwidth profileItems">
        <label className="boldlabel">
          From Previous Round:
          <p>
            <small>(Teams in Previous round: {teamslen})</small>
            <br />
            <small>( Total Groups in Previous round: {currentround?.length} )</small>
            <br />
            <small>(Qualifying Teams from Previous round: {qteamslen})</small>
            <br />
            <small>
              (Qaulifying teams from each group in Previous round:{" "}
              {currentroundvariables?.qualifyingteams})
            </small>
          </p>
        </label>

        <div ref={ref5}>
          <label className="boldlabel">
            {`No. of Groups `}
            <p>
              <small>(Teams in current scheduling round: {teamsGoingToNextRound})</small>
              <br />
              <small>
                (Average no of Teams in each group:{" "}
                {parseInt(teamsGoingToNextRound / (noOfKoGroups || 1))})
              </small>
            </p>
          </label>
          <Select
            value={noOfKoGroups}
            getPopupContainer={() => ref5.current}
            placeholder=" 1,2,3,4...."
            style={{ minWidth: "200px", maxWidth: "200px" }}
            allowClear
            onChange={(e) => handleChange(e, "group")}
            onClear={() => {
              setNoOfKoGroups();
            }}
            options={Array.from({ length: teamsGoingToNextRound / 2 + 1 }, (_, i) => {
              const condition = i > 0;
              return condition ? { label: i, value: i } : null;
            }).filter((e) => e)}
          />
        </div>
      </Form.Item>

      <Form.Item required className="halfwidth profileItems">
        <label className="boldlabel">No. of teams moving from each group</label>
        <div ref={ref6}>
          <Select
            getPopupContainer={() => ref6.current}
            value={noOfTeamsFromEGroups}
            placeholder={"1,2,3,4,...."}
            style={{ minWidth: "200px", maxWidth: "200px" }}
            allowClear
            onChange={handleChange}
            onClear={() => {
              setNoOfTeamsFromEGroups();
            }}
            options={Array.from(
              { length: noOfKoGroups === 1 ? teamsGoingToNextRound + 1 : parseInt(condition3 + 1) },
              (_, i) => {
                return i > 0 && { label: i, value: i };
              }
            ).filter((e) => e)}
          />
        </div>
      </Form.Item>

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
          <div ref={ref7}>
            <Select
              className="ceinputfieldnos selectSmaller"
              bordered={true}
              onSelect={(e) => setkillpoints(e)}
              value={killpoints}
              getPopupContainer={() => ref7.current}>
              {Array(50)
                .fill(null)
                .map((_, i) => (
                  <Option value={i + 1} key={`killpoints${i + 1}`}>
                    {i + 1}
                  </Option>
                ))}
            </Select>
          </div>
        </Form.Item>
        <Form.Item className="profileItems">
          <label className="boldlabel">Points for 1st rank</label>
          <div ref={ref8}>
            <Select
              className="ceinputfieldnos selectSmaller"
              bordered={true}
              onSelect={(e) => setistrankpoints(e)}
              value={istrankpoints}
              getPopupContainer={() => ref8.current}>
              {Array(51)
                .fill(null)
                .map((_, i) => (
                  <Option value={i} key={`1strankpoints${i}`}>
                    {i}
                  </Option>
                ))}
            </Select>
          </div>
        </Form.Item>
        <Form.Item
          className="profileItems"
          help={
            lastrankpoints > istrankpoints
              ? "Last rank points can not be greater than First rank points"
              : undefined
          }
          validateStatus={lastrankpoints > istrankpoints ? "error" : "success"}>
          <label className="boldlabel">Points for Last rank</label>
          <div ref={ref9}>
            <Select
              getPopupContainer={() => ref9.current}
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
          </div>
        </Form.Item>
      </Form>
    </Col>
  );
};

export default RightRow;
