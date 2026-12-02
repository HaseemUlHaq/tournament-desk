import React from "react";
import { Col, DatePicker, Form, Modal, Row } from "antd";
import InputTextField from "../FormItem/InputTextField";

function ExperienceModal({
  organizer,
  showExperienceModal,
  setShowExperienceModal,
  values,
  setFieldValue,
  handleChanges
}) {
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFieldValue("experience.pictures", {
        file: file,
        preview: URL.createObjectURL(file)
      });
    }
  };

  return (
    <Modal
      title="Add Your Experience"
      centered
      open={showExperienceModal}
      style={{ marginBlock: "2rem" }}
      destroyOnClose
      onOk={() => {
        setShowExperienceModal(false);
      }}
      onCancel={() => {
        setShowExperienceModal(false);
      }}>
      <Row gutter={[2, 2]} justify="space-between">
        <Col span={11}>
          <InputTextField
            name="experience.name"
            label="Event Name"
            placeholder="Event Name"
            required
          />
        </Col>
        <Col span={11}>
          <Form.Item className="profileItems">
            <label className="boldlabel">Event Date</label>
            <DatePicker
              value={values?.date}
              onChange={(value) => handleChanges("experience.date", value, setFieldValue)}
              inputReadOnly
              showToday
            />
          </Form.Item>
        </Col>
        <Col span={11}>
          <InputTextField
            name="experience.location"
            label="Event Place"
            placeholder="e.g Islamabad"
          />
        </Col>
        <Col span={11}>
          <InputTextField
            name="experience.teamName"
            label={organizer ? "Panel Name" : "Team Name"}
            placeholder={organizer ? "Panel Name" : "Team Name"}
          />
        </Col>
        <Col span={11}>
          <InputTextField name="experience.role" label="Role" placeholder="Enter your role" />
        </Col>
        <Col span={11}>
          <InputTextField
            name="experience.awards"
            label="Award & Prices"
            placeholder="Award & Prices"
          />
        </Col>
        <Col span={11}>
          <InputTextField
            type="textArea"
            name="experience.description"
            label="Description"
            placeholder="Description"
          />
        </Col>
        <Col span={11}>
          <Form.Item className="profileItems border">
            <label className="boldlabel">Add Pictures</label>

            <input id="fileInput" type={"file"} accept="image/*" onChange={handleImageUpload} />
          </Form.Item>
        </Col>
        {values?.pictures?.preview && (
          <Col span={24}>
            <Form.Item className="profileItems border">
              <img src={values?.pictures?.preview} alt="Experience Image" />
            </Form.Item>
          </Col>
        )}
      </Row>
    </Modal>
  );
}

export default ExperienceModal;
