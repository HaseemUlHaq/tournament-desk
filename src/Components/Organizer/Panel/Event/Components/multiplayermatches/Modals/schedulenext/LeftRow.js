import { Col, Form, Select } from "antd";
import React, { useMemo, useRef } from "react";
import { useSelector } from "react-redux";
import { error } from "../../../../../../../../common/Alerts/Message";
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
  setmaxteams,
  wildCardData,
  wildCard,
  setWildCard
}) => {
  const Matches = useSelector((state) => state.matches.matches);
  const roundvariables = useSelector((state) => state.matches?.roundvariables);
  const currentroundvariables = roundvariables[Matches?.currentround];
  const currentround = Matches?.rounds[Matches?.currentround];
  let qteamslen = 0;
  // let teamslen = 0;
  currentround?.forEach((e) => {
    const ele = e;
    ele?.matches[0].table?.forEach((e, i) => {
      if (i < currentroundvariables?.qualifyingteams) {
        qteamslen++;
      }
      // teamslen++;
    });
  });

  const ref1 = useRef();
  const ref2 = useRef();
  const ref3 = useRef();
  const ref4 = useRef();
  const ref5 = useRef();
  const ref6 = useRef();

  const selectedWildCardData = useMemo(() => wildCardData?.find((card) => card?._id === wildCard));
  console.log({ selectedWildCardData });
  let teamsingroupscouldbe = parseInt(qteamslen / (noOfKoGroups || 1)) || 1;
  teamsingroupscouldbe =
    selectedWildCardData?.noOfSlots > 0
      ? teamsingroupscouldbe + Number(selectedWildCardData?.noOfSlots)
      : teamsingroupscouldbe;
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
          <div ref={ref1}>
            <Select
              className="ceinputfieldnos selectSmaller"
              title="Hours"
              bordered={true}
              onSelect={onSelect}
              getPopupContainer={() => ref1.current}>
              {Array(24)
                .fill(null)
                .map((_, i) => (
                  <Option value={i < 10 ? "0" + (i + 1) : `${i + 1}`} key={`playingHours${i + 1}`}>
                    {i + 1}
                  </Option>
                ))}
            </Select>
          </div>
        </Form.Item>
        <Form.Item className="profileItems">
          <label className="boldlabel">Minutes</label>
          <div ref={ref2}>
            <Select
              className="ceinputfieldnos selectSmaller"
              title="Minutes"
              bordered={true}
              onSelect={onSelect}
              getPopupContainer={() => ref2.current}>
              {Array(60)
                .fill(null)
                .map((_, i) => (
                  <Option value={i < 10 ? "0" + i : i} key={`playingMinutes${i}`}>
                    {i}
                  </Option>
                ))}
            </Select>
          </div>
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
          <div ref={ref3}>
            <Select
              className="ceinputfieldnos selectSmaller"
              title="Hours"
              bordered={true}
              onSelect={onSelect}
              getPopupContainer={() => ref3.current}>
              {Array(25)
                .fill(null)
                .map((_, i) => (
                  <Option value={i} key={`breakHours${i}`}>
                    {i}
                  </Option>
                ))}
            </Select>
          </div>
        </Form.Item>
        <Form.Item className="profileItems">
          <label className="boldlabel">Minutes</label>
          <div ref={ref4}>
            <Select
              className="ceinputfieldnos selectSmaller"
              title="Minutes"
              bordered={true}
              onSelect={onSelect}
              getPopupContainer={() => ref4.current}>
              {Array(60)
                .fill(null)
                .map((_, i) => (
                  <Option value={i} key={`breakMinutes${i}`}>
                    {i}
                  </Option>
                ))}
            </Select>
          </div>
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
          <div ref={ref5}>
            <Select
              className="ceinputfieldnos selectSmaller"
              title="minimumteams"
              bordered={true}
              value={minteams}
              getPopupContainer={() => ref5.current}
              onSelect={(e) => {
                if (e > maxteams) {
                  error("Min can not be greater than max");
                } else {
                  setminteams(e);
                }
              }}>
              {Array(teamsingroupscouldbe)
                .fill(null)
                .map((_, i) => (
                  <Option value={i} key={`minimumteams${i}`}>
                    {i}
                  </Option>
                ))}
            </Select>
          </div>
        </Form.Item>
        <Form.Item className="profileItems">
          <label className="boldlabel">Maximum</label>
          <div ref={ref6}>
            <Select
              className="ceinputfieldnos selectSmaller"
              title="Maximumteams"
              bordered={true}
              value={maxteams}
              getPopupContainer={() => ref6.current}
              onSelect={(e) => {
                setmaxteams(e);
              }}>
              {Array(teamsingroupscouldbe)
                .fill(null)
                .map((_, i) => (
                  <Option value={i + 1} key={`Maximumteams${i}`}>
                    {i + 1}
                  </Option>
                ))}
            </Select>
          </div>
        </Form.Item>
      </Form>

      {wildCardData && (
        <Form.Item className="profileItems">
          <label className="boldlabel">Select Wild Card</label>
          <div ref={ref6}>
            <Select
              className="ceinputfieldnos selectSmaller"
              title="Select Wild Card"
              allowClear
              onClear={() => {
                setWildCard("");
                setmaxteams("");
              }}
              bordered={true}
              value={wildCard}
              onSelect={(e) => {
                setWildCard(e);
              }}>
              {wildCardData?.map((card) => (
                <Option value={card?._id} key={card?._id}>
                  {card?.name} | Fee: {card?.registrationFee} | slots :{card?.noOfSlots}
                </Option>
              ))}
            </Select>
          </div>
        </Form.Item>
      )}
    </Col>
  );
};

export default LeftRow;
