import React, { useState } from "react";
import { Modal, Button, Select } from "antd";
import { Alert, Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

const { Option } = Select;

// const primary = "#1e9884";
const InviteModal = ({ visible, setVisible }) => {
  const [role, setRole] = useState(null);
  const [inviting, setInviting] = useState(false); //for loading

  const Invite = () => {
    setInviting(true);
    setTimeout(() => {
      setVisible(false);

      setInviting(false);
    }, 5000);
  };

  // Select Input Functions
  const onChange = (value) => {
    console.log(`selected ${value}`, role);
    setRole(value);
  };

  return (
    <React.Fragment>
      {inviting ? (
        <Spin
          tip="Please Wait..."
          wrapperClassName="spinContainer"
          size="large"
          indicator={<LoadingOutlined />}>
          <Alert message=" " description=" " type="" />
        </Spin>
      ) : (
        <Modal
          className="Modal"
          visible={visible}
          centered={true}
          destroyOnClose={true}
          footer={null}
          closable={false}
          confirmLoading={true}
          onCancel={() => setVisible(false)}>
          <h1 style={{ textAlign: "center", fontWeight: "600" }}> Select Role </h1>
          <Select
            showSearch
            placeholder="Select Role"
            defaultValue={"manager"}
            optionFilterProp="children"
            onChange={onChange}
            filterOption={(input, option) =>
              option.children.toLowerCase().includes(input.toLowerCase())
            }>
            <Option value="manager">Manager</Option>
            <Option value="jack">Jack</Option>
            <Option value="lucy">Lucy</Option>
            <Option value="tom">Tom</Option>
          </Select>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "5%"
            }}>
            <Button type="primary" onClick={() => Invite()}>
              Done
            </Button>
          </div>
        </Modal>
      )}
    </React.Fragment>
  );
};

export default InviteModal;
