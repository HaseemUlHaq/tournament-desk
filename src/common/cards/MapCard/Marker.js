import React from "react";
import "./Marker.css";

const Marker = (props) => {
  const { color, name } = props;
  const greatPlaceStyle = {
    position: "absolute",
    transform: "translate(-50%, -50%)",
    backgroundColor: color,
    cursor: "pointer"
  };
  return (
    <div>
      {/* <div className="pin bounce" style={greatPlaceStyle} title={name} />
      <div className="pulse" /> */}
      <div style={greatPlaceStyle}>{name}</div>
    </div>
  );
};

export default Marker;
