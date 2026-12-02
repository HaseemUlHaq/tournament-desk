import { Button } from "antd";
import React from "react";

function VS({ index, item, loading, Orderloading }) {
  const win = item?.match?.win;

  const classes = "btnMobileDimensions draftbutton equalWidhtButton m-0";

  return (
    <div
      className="MatchCardVsInfo"
      style={{
        display: "flex",
        alignItems: "center",
        height: "100%",
        justifyContent: "center",
        flexDirection: "column",
        color: "#515151"
      }}>
      <h1> VS </h1>
      <span>Match {index + 1}</span>
      {win.length === 0 ? (
        <Button
          loading={loading}
          style={{ width: "80px" }}
          type="ghost"
          onClick={() => {
            if (!Orderloading && !loading) {
              console.log(Orderloading);
            }
          }}
          className={`${classes}  GREY DRAW`}>
          {loading ? "" : "Draw"}
        </Button>
      ) : win === "draw" ? (
        <span style={{ color: "var(--grey)" }}>(Draw)</span>
      ) : null}
    </div>
  );
}

export default VS;
