import { Form, Input } from "antd";
import React from "react";

function Formitem({
  name,
  labeler,
  classnames,
  inputMessage,
  validateStatus,
  type,
  PNumber,
  VPass,
  setPassword,
  setPNumber,
  CVPass,
  setCPassword,
  handleOnFormItemChange
}) {
  console.log(type);
  return (
    <React.Fragment>
      {type === "number" ||
      type === "password" ||
      type === "cpassword" ||
      type === "radio" ||
      type === "calender" ? (
        <>
          {type === "number" && (
            <Form.Item
              label={labeler}
              hasFeedback
              rules={[{ required: true }]}
              validateStatus={
                PNumber?.length === 0 ? "" : PNumber?.length === 10 ? "success" : "error"
              }
              help={
                PNumber?.length === 0
                  ? ""
                  : PNumber?.length !== 10
                  ? "length should be 10 digits"
                  : null
              }
              name="phone">
              <Input
                onChange={(e) => setPNumber(e.target.value)}
                type={type}
                style={{
                  borderRadius: "5px",
                  lineHeight: "38px",
                  marginTop: "5px"
                }}
                placeholder="Enter your number"
                addonBefore="+92"
                className="inputnumber"
                // style={{ width: "100%" }}
              />
            </Form.Item>
          )}
          {type === "password" && (
            <Form.Item
              label="Password"
              rules={[{ required: true }]}
              hasFeedback
              validateStatus={VPass}
              help={VPass === "error" ? "password must include 8 characters" : null}
              name="password">
              <Input.Password
                autoComplete="new-password"
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  borderRadius: "5px",
                  lineHeight: "38px",
                  marginTop: "5px"
                }}
                placeholder="Enter your password"
              />
            </Form.Item>
          )}
          {type === "cpassword" && (
            <Form.Item
              label="Confirm Password"
              rules={[{ required: true }]}
              name="cpassword"
              hasFeedback
              validateStatus={CVPass}
              help={CVPass === "error" ? " Please enter same password in both fields" : null}>
              <Input.Password
                onChange={(e) => setCPassword(e.target.value)}
                style={{
                  borderRadius: "5px",
                  lineHeight: "38px",
                  marginTop: "5px"
                }}
                placeholder="Enter your confirm password"
              />
            </Form.Item>
          )}
        </>
      ) : (
        <Form.Item
          label={labeler}
          rules={[
            {
              required: true
            }
          ]}
          className=""
          validateStatus={validateStatus ? validateStatus : " "}
          name={name}
          hasFeedback>
          <Input
            placeholder={inputMessage}
            onChange={(e) => handleOnFormItemChange(e.target.value)}
            className={classnames}
            style={{
              borderRadius: "5px",
              lineHeight: "38px",
              marginTop: "5px"
            }}
            // type={type ? type : ""}
          />
        </Form.Item>
      )}
    </React.Fragment>
  );
}

export default Formitem;
