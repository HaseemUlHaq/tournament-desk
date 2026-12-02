import React, { Fragment } from "react";
import { Row, Col, Image as AntImage, Form, Input, DatePicker, Select, Button } from "antd";
import { fallbackcover } from "../../../common/Utils";
import FadeInImage from "../../../common/Images/FadeInImage";
import moment from "moment";
import ExperienceModal from "../../../common/Model/ExperienceModal";
import { IoAddSharp } from "react-icons/io5";
import { LOCATIONS } from "../../../Config/helpers/constants";
const { TextArea } = Input;
const { Option } = Select;

function Player({
  coverImage,
  onImageFileChange,
  profileImage,
  setName,
  Name,
  username,
  Location,
  setLocation,
  DOB,
  setDOB,
  description,
  setDescription,
  NickName,
  setNickName,
  setRole,
  Role,
  Sports,
  setSports,
  Awards,
  setAwards,
  Endorsements,
  setEndorsements,
  setUsername,
  // LName,
  // setLName,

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
  // setIsExperienceAdded,
  Image
  // Ename,
  // Edate,
  // Eplace,
  // Erole,
  // PanelName,
  // Edescription,
  // Eaward
}) {
  return (
    <Fragment>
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
              {/* <Image
                                wrapperClassName="CoverImageWrapper"
                                className="CoverImage"
                                preview={false}
                                src={coverImage?.preview}
                                style={{
                                    objectFit: coverImage?.preview ? "cover" : "cover",
                                    // transform: coverImage ? "scale(.5)" : "scale(1)"
                                }}
                                fallback={fallbackcover}
                            /> */}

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
            <Col lg={11} md={11} xs={24} sm={24} className="playerformPadding">
              <Form
                name="basic"
                labelCol={{ span: 24 }}
                wrapperCol={{ span: 24 }}
                initialValues={{ remember: true }}
                autoComplete="off">
                <Form.Item className=" profileItems border">
                  <label className="boldlabel required"> Name</label>
                  <Input
                    onChange={(e) => setName(e.target.value)}
                    value={Name}
                    autoComplete="false"
                    type="text"
                    className="playerformfield"
                    placeholder="Enter your First Name"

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

                <Form.Item className=" profileItems border">
                  <label className="boldlabel">Nick Name</label>
                  <Input
                    onChange={(e) => setNickName(e.target.value)}
                    value={NickName}
                    autoComplete="false"
                    type="text"
                    className="playerformfield"
                    placeholder="Enter your Nick Name"

                    // style={{ width: "100%" }}
                  />
                </Form.Item>

                <Form.Item className=" profileItems  ">
                  <label className="boldlabel required">Date of Birth</label>
                  <br />
                  <DatePicker
                    initialValue={undefined}
                    inputReadOnly
                    value={DOB ? moment(DOB) : undefined}
                    className="playerDob"
                    showToday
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

                <Form.Item className=" profileItems border">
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
            <Col lg={11} md={11} xs={24} sm={24} className="playerformPadding">
              <Form
                name="basic"
                labelCol={{ span: 24 }}
                wrapperCol={{ span: 24 }}
                initialValues={{ remember: true }}
                autoComplete="off">
                <Form.Item className=" profileItems halfwidth">
                  <label className="boldlabel required">Sports you play</label>
                  <Select
                    className="playerselectfield"
                    title="Teams"
                    bordered={true}
                    value={Sports}
                    onChange={(e) => setSports(e)}>
                    <Option value="cricket" key="cricket">
                      Cricket
                    </Option>
                    <Option value="football" key="football">
                      Football
                    </Option>
                    <Option value="tennis" key="tennis">
                      Tennis
                    </Option>
                  </Select>
                </Form.Item>

                <Form.Item className=" profileItems border">
                  <label className="boldlabel">Role</label>

                  <Input
                    onChange={(e) => setRole(e.target.value)}
                    value={Role}
                    className="playerformfield"
                    placeholder="Enter your role"
                  />
                </Form.Item>
                <Form.Item className=" profileItems border">
                  <label className="boldlabel">Awards and accomplishments</label>
                  <Select
                    value={Awards}
                    // mode="multiple"
                    className="playertagfield"
                    placeholder="e.g   “ Spartans Club “"
                    onChange={(e) => setAwards(e)}>
                    <Option value="award1" key="award1">
                      award1
                    </Option>
                    <Option value="award2" key="award2">
                      award2
                    </Option>
                    <Option value="award3" key="award3">
                      award3
                    </Option>
                    <Option value="award4" key="award4">
                      award4
                    </Option>
                  </Select>
                </Form.Item>
                <Form.Item className=" profileItems border">
                  <label className="boldlabel">Endorsements (if any)</label>
                  <div className="playerendorsement">
                    <Select
                      value={Endorsements}
                      style={{
                        width: "70%",
                        marginTop: "11px",
                        lineHeight: "28px"
                      }}
                      placeholder="e.g   “ Search “"
                      onChange={(e) => setEndorsements(e)}>
                      <Option value="endo1" key="endo1">
                        endo1
                      </Option>
                      <Option value="endo2" key="endo1">
                        endo2
                      </Option>
                      <Option value="endo3" key="endo1">
                        endo3
                      </Option>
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
                  <label className="boldlabel">Experiences</label>
                  <ExperienceModal
                    organizer={false}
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
                    Image={Image}
                    Title="Player Experience"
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
          </Row>
        </div>
      </Fragment>
    </Fragment>
  );
}

export default Player;
