import React, { Fragment } from "react";
import Style from "./ErrorStyle";
// import Navbar from "../../modules/home/navbar";

const Error401 = () => {
  return (
    <Fragment>
      {/* <Navbar /> */}
      <div style={Style.ElementCenteredStyle}>
        <h1>You are not authorized to access this Page</h1>
      </div>
    </Fragment>
  );
};
export default Error401;
