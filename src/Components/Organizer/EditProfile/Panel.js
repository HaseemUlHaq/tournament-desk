import React, { Fragment } from "react";
import { Row, Col, Image, Form, Input, DatePicker } from "antd";
import { fallbackcover } from "../../../common/Utils";
import moment from "moment";
import FadeInImage from "../../../common/Images/FadeInImage";
function Panel({
  coverImage,
  onImageFileChange,
  profileImage,
  setName,
  Name,
  Location,
  setLocation,
  DOB,
  setDOB,
  description,
  setDescription,
  setUsername,
  username
}) {
  return (
    <Fragment>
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
          <Col lg={11} md={11} sm={24} xs={24} className="ceinputformpadding">
            <Form
              name="basic"
              labelCol={{ span: 24 }}
              wrapperCol={{ span: 24 }}
              initialValues={{ remember: true }}
              // onFinish={onFinish}
              // onFinishFailed={onFinishFailed}
              autoComplete="off">
              <Form.Item name="name" className=" profileItems border">
                <label className="required boldlabel">Name of Panel</label>
                <Input
                  onChange={(e) => setName(e.target.value)}
                  value={Name}
                  autoComplete="false"
                  type="text"
                  className="ceinputfield"
                  placeholder="e.g   “ Spartans Club “"

                  // style={{ width: "100%" }}
                />
              </Form.Item>

              <Form.Item name="username" className=" profileItems border">
                <label className="required boldlabel">User Name</label>
                <Input
                  onChange={(e) => setUsername(e.target.value)}
                  value={username}
                  autoComplete="false"
                  type="text"
                  className="ceinputfield"
                  placeholder="Unique panel name"
                />
              </Form.Item>

              <Form.Item name="experience" className=" profileItems border">
                <label className="boldlabel">Description</label>
                <Input.TextArea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="ceinputfielddesc"
                  placeholder="e.g   “ Cyberpunks FTS Collectibles “"
                />
              </Form.Item>

              {/* <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
                  <Button type="primary" htmlType="submit">
                    Submit
                  </Button>
                </Form.Item> */}
            </Form>
          </Col>
          <Col lg={11} md={11} sm={24} xs={24} className="ceinputformpadding">
            {" "}
            <Form
              name="basic"
              labelCol={{ span: 24 }}
              wrapperCol={{ span: 24 }}
              initialValues={{ remember: true }}
              // onFinish={onFinish}
              // onFinishFailed={onFinishFailed}
              autoComplete="off">
              <Form.Item name="dob" className=" profileItems">
                <label className="boldlabel required">Establish in</label>
                <DatePicker
                  disabledDate={(current) => {
                    return current && current > moment().add(0, "day");
                  }}
                  style={{ marginTop: "8px" }}
                  showToday
                  inputReadOnly
                  value={DOB ? moment(DOB) : undefined}
                  onChange={(e, formated) => setDOB(formated)}
                />
              </Form.Item>
              <Form.Item name="location" className="halfwidth profileItems">
                <label className="boldlabel required">Location</label>

                <Input
                  value={Location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="ceinputfield"
                  placeholder="e.g Islamabad"
                />
              </Form.Item>
            </Form>
          </Col>
        </Row>
      </div>
    </Fragment>
  );
}

export default Panel;
