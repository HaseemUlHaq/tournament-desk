import React from "react";
import { Button } from "antd";

export const CustomButton = ({ type, style, small, onClick, children, className }) => {
  return (
    <Button
      type={type}
      style={style}
      onClick={onClick}
      className={`${className} ${small ? "smallBtn" : undefined} responsivebutton`}>
      {children}
    </Button>
  );
};
