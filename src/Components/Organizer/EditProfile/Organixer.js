import React, { Fragment } from "react";
import { Row, Col, Image as AntImage, Form, Input, DatePicker, Select, Button } from "antd";
import { fallbackcover } from "../../../common/Utils";
import moment from "moment";
import FadeInImage from "../../../common/Images/FadeInImage";
import { IoAddSharp } from "react-icons/io5";
import ExperienceModal from "../../../common/Model/ExperienceModal";
import { LOCATIONS } from "../../../Config/helpers/constants";
const { TextArea } = Input;
const { Option } = Select;

const children = [];
for (let i = 10; i < 36; i++) {
  children.push(<Option key={i.toString(36) + i}>{i.toString(36) + i}</Option>);
}
function Organixer({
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
  username,

  Awards,
  setAwards,
  Endorsements,
  setEndorsements,

  setEname,
  setEdate,
  setEplace,
  setPanelName,
  setErole,
  setEaward,
  setEdescription,
  setEPics,
  setModal2Open,
  modal2Open,
  setIsExperienceAdded,
  Image,
  Ename,
  Edate,
  Eplace,
  Erole,
  PanelName,
  Edescription,
  Eaward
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
              height: "330px",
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
            <AntImage
              preview={false}
              wrapperClassName="profileImageWrapper"
              className="ProfileImage"
              src={profileImage?.preview}
              fallback={fallbackcover}
            />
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
          <Col lg={11} md={11} xs={24} sm={24} className="ceinputformpadding">
            <Form
              name="basic"
              labelCol={{ span: 24 }}
              wrapperCol={{ span: 24 }}
              initialValues={{ remember: true }}
              autoComplete="off">
              <Form.Item className="profileItems border">
                <label className="boldlabel required"> Name</label>
                <Input
                  value={Name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="false"
                  type="text"
                  className="playerformfield"
                  placeholder="Enter First your Name"

                  // style={{ width: "100%" }}
                />
              </Form.Item>
              <Form.Item className="profileItems border">
                <label className="boldlabel">User Name</label>
                <Input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="false"
                  type="text"
                  className="playerformfield"
                  placeholder="Unique User name"
                />
              </Form.Item>

              <Form.Item className="profileItems  ">
                <label className="boldlabel required">Date of Birth</label>
                <br />
                <DatePicker
                  className="playerDob"
                  initialValue={undefined}
                  value={DOB ? moment(DOB) : undefined}
                  inputReadOnly
                  onChange={(e, i) => setDOB(i)}
                />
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

              {/* <Form.Item className="profileItems border">
                <label className="boldlabel">Experiences</label>

                <Input
                  value={Organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="ceinputfielddesc"
                  placeholder="Name of Organization"
                />
                <Input
                  value={Role}
                  onChange={(e) => setRole(e.target.value)}
                  className="ceinputfielddesc"
                  placeholder="Your Role"
                />
                <Input
                  value={Responsibility}
                  onChange={(e) => setResponsibility(e.target.value)}
                  className="ceinputfielddesc"
                  placeholder="Your Responsibility"
                />
              </Form.Item> */}

              <Form.Item className="profileItems border">
                <label className="boldlabel">Experiences</label>
                <ExperienceModal
                  organizer={true}
                  setEname={setEname}
                  setEdate={setEdate}
                  setEplace={setEplace}
                  setPanelName={setPanelName}
                  setErole={setErole}
                  setEaward={setEaward}
                  setEdescription={setEdescription}
                  setEPics={setEPics}
                  setModal2Open={setModal2Open}
                  modal2Open={modal2Open}
                  setIsExperienceAdded={setIsExperienceAdded}
                  Image={Image}
                  Ename={Ename}
                  Edate={Edate}
                  Eplace={Eplace}
                  Erole={Erole}
                  PanelName={PanelName}
                  Edescription={Edescription}
                  Eaward={Eaward}
                  Title="Organizer Experience"
                  type={"create"}
                />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-start",
                    alignItems: "center",
                    gap: "1rem"
                  }}>
                  <span>Update Experience</span>
                  <Button
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center"
                    }}
                    type="primary"
                    shape="circle"
                    onClick={() => setModal2Open(true)}
                    icon={<IoAddSharp />}
                    size={"large"}
                  />
                </div>
              </Form.Item>
            </Form>
          </Col>
          <Col sm={24} xs={24} md={11} lg={11} className="ceinputformpadding">
            {" "}
            <Form
              name="basic"
              labelCol={{ span: 24 }}
              wrapperCol={{ span: 24 }}
              initialValues={{ remember: true }}
              autoComplete="off">
              <Form.Item className="profileItems border">
                <label className="boldlabel">Awards and accomplishments</label>
                <Select
                  mode="tags"
                  style={{ marginTop: "5px" }}
                  className="playertagfield"
                  placeholder="e.g   “ Spartans Club “"
                  onChange={(e) => setAwards(e)}
                  value={Awards}>
                  {children}
                </Select>
              </Form.Item>
              <Form.Item className="profileItems border">
                <label className="boldlabel">Endorsements (if any)</label>
                <div className="cemaxinput">
                  <Select
                    mode="tags"
                    value={Endorsements}
                    style={{
                      marginTop: "5px",
                      lineHeight: "28px"
                    }}
                    placeholder="e.g   “ Search “"
                    onChange={(e) => setEndorsements(e)}>
                    {children}
                  </Select>
                  <Button
                    style={{
                      marginTop: "11px",
                      borderRadius: "5px",
                      marginLeft: "10px"
                    }}
                    type="primary">
                    Send Requests
                  </Button>
                </div>
              </Form.Item>
              <Form.Item className="profileItems border">
                <label className="boldlabel">Description</label>
                <div className="cemaxinput">
                  <TextArea
                    rows={5}
                    value={description}
                    onChange={({ currentTarget }) => setDescription(currentTarget.value)}
                    placeholder="Something about yourself..."
                  />
                </div>
              </Form.Item>
            </Form>
          </Col>
        </Row>
      </div>
    </Fragment>
  );
}

export default Organixer;
