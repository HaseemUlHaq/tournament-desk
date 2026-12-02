import React, { Fragment } from "react";
import { Row, Col, Image, Form, Input, DatePicker, Radio, Select } from "antd";
import { fallbackcover } from "../../../common/Utils";
import moment from "moment";
import FadeInImage from "../../../common/Images/FadeInImage";
import { LOCATIONS } from "../../../Config/helpers/constants";
const { Option } = Select;
function Team({
  coverImage,
  onImageFileChange,
  profileImage,
  setName,
  Name,
  setUsername,
  username,
  Location,
  setLocation,
  DOB,
  setDOB,
  description,
  setDescription,
  setSportsType,
  SportsType,
  Sports,
  setSports
}) {
  return (
    <Fragment>
      <div>
        <Row>
          <Col sm={24} xs={24} md={24} style={{ position: "relative" }}>
            <div
              style={{
                position: "relative",
                width: "96%",
                margin: "auto",
                background: "#DADADA",
                borderRadius: "8px"
              }}
              className="CoverImageWrapper">
              <FadeInImage
                className="CoverImage"
                type={"Fadecover"}
                radiusAll
                src={coverImage?.preview === "" ? null : coverImage?.preview}
              />
              <div className="profileuploaders">
                <label htmlFor="coveruploader" style={{}}>
                  <img src="/images/icons/camera.png" alt="" />
                  {coverImage?.preview.includes("undefined") ? (
                    <span>Add your Cover image</span>
                  ) : null}
                </label>
                <input
                  type="file"
                  name="CoverImage"
                  className="uploaderInput"
                  id="coveruploader"
                  accept="image/*"
                  onChange={onImageFileChange}
                />
              </div>
            </div>
            <div className="profileuploaderForProfile">
              {!profileImage?.preview.includes("undefined") ? (
                <Image
                  preview={false}
                  wrapperClassName="profileImageWrapper"
                  className="ProfileImage"
                  src={profileImage?.preview}
                  fallback={fallbackcover}
                />
              ) : null}
              <div
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%"
                }}>
                <label htmlFor="profileuploader">
                  <img src="/images/icons/camerasmall.png" alt="" />
                  {profileImage?.preview.includes("undefined") ? <span>Add Profile</span> : null}
                </label>
                <input
                  type="file"
                  name="profileImage"
                  className="uploaderInput"
                  id="profileuploader"
                  accept="image/*"
                  onChange={onImageFileChange}
                />
              </div>
            </div>
          </Col>
        </Row>
        <div className="formorganizer">
          <Row justify="space-between">
            <Col lg={11} md={11} sm={24} xs={24} className="cteamfpadding">
              <Form
                name="basic"
                labelCol={{ span: 24 }}
                wrapperCol={{ span: 24 }}
                initialValues={{ remember: true }}
                autoComplete="off">
                <Form.Item name="name" className="profileItems border">
                  <label className="boldlabel required">Name of Team</label>
                  <Input
                    value={Name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="false"
                    type="text"
                    className="teamnamefield"
                    placeholder="e.g   “ Spartans Club “"

                    // style={{ width: "100%" }}
                  />
                </Form.Item>

                <Form.Item className=" profileItems border">
                  <label className="boldlabel required"> User Name</label>
                  <Input
                    onChange={(e) => setUsername(e.target.value)}
                    value={username}
                    autoComplete="false"
                    type="text"
                    className="playerformfield"
                    placeholder="Enter unique user name"
                  />
                </Form.Item>

                <Form.Item name="experience" className="profileItems border">
                  <label className="boldlabel">Description</label>

                  <Input.TextArea
                    onChange={(e) => setDescription(e.target.value)}
                    value={description}
                    className="teamdescfield"
                    placeholder="e.g   “ Cyberpunks FTS Collectibles “"
                  />
                </Form.Item>
                <Form.Item name="type" className="profileItems border">
                  <label className="boldlabel required">Type of Sport</label>
                  <Radio.Group value={SportsType} onChange={(e) => setSportsType(e.target.value)}>
                    <Radio value="sports">Physical Sports</Radio>
                    <Radio value="esports">E-Sports</Radio>
                  </Radio.Group>
                </Form.Item>
                {/* <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
                  <Button type="primary" htmlType="submit">
                    Submit
                  </Button>
                </Form.Item> */}
              </Form>
            </Col>
            <Col lg={11} md={11} sm={24} xs={24} className="cteamfpadding">
              {" "}
              <Form
                name="basic"
                labelCol={{ span: 24 }}
                wrapperCol={{ span: 24 }}
                initialValues={{ remember: true }}
                autoComplete="off">
                <Form.Item name="role" className="profileItems halfwidth">
                  <label className="boldlabel required">Name of Sports</label>
                  <Select
                    style={{
                      lineHeight: "28px",
                      marginTop: "11px"
                    }}
                    placeholder="Cricket"
                    title="Teams"
                    bordered={true}
                    value={Sports}
                    onChange={(e) => setSports(e)}>
                    <Option value="cricket">Cricket</Option>
                    <Option value="football">Football</Option>
                    <Option value="tennis">Tennis</Option>
                  </Select>
                </Form.Item>

                {/* location */}
                <Form.Item required label="Location">
                  <Select
                    className="mb-2 w-100"
                    aria-required
                    value={Location}
                    placeholder="Location"
                    title="Location"
                    bordered={true}
                    name="location"
                    onChange={(value) => setLocation(value)}>
                    {LOCATIONS.map((item, index) => (
                      <Option key={index} value={item.value}>
                        {item.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
                <Form.Item name="dob" className="profileItems">
                  <label className="boldlabel">Establish in</label>
                  <DatePicker
                    className="mt8"
                    inputReadOnly
                    disabledDate={(current) => {
                      return current && current > moment().add(0, "day");
                    }}
                    value={DOB ? moment(DOB) : undefined}
                    onChange={(e, i) => setDOB(i)}
                  />
                </Form.Item>
              </Form>
            </Col>
          </Row>
        </div>
      </div>
    </Fragment>
  );
}

export default Team;
