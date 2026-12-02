import { Image as IMG } from "antd";
import React, { useEffect } from "react";
import { useRef } from "react";
import { useState } from "react";
import { fallbackcover } from "../Utils";

function FadeInPostImage({ src }) {
  const [loading, setloading] = useState(true);
  const [s, sets] = useState(src);
  const height = useRef();
  useEffect(() => {
    sets(src);
    let i = new Image();
    i.src = src;
    height.current = i.height > 800 ? 800 : i.height < 100 ? 100 : i.height;
    i = null;
    return () => {
      setloading(null);
      height.current = null;
    };
  }, [src]);

  return (
    <>
      {loading ? (
        <div
          style={{
            minWidth: "100%",
            minHeight: `${height.current}px`,
            padding: "20px",
            zIndex: "2",
            position: "releative",
            left: "0",
            top: "0",
            margin: "auto",
            background: "#f8f8f8"
          }}
        />
      ) : null}
      <IMG
        itemRef={height}
        alt="img"
        width={"100%"}
        className={"timelineimage"}
        preview={loading === false}
        style={{
          opacity: loading ? "0" : 1,
          height: loading ? "1px" : "auto",
          transition: "all .3s",
          display: "flex",
          transitionDelay: ".15s"
        }}
        src={s}
        onError={() => {
          setloading(false);
          sets(fallbackcover);
        }}
        onLoad={() => {
          setloading(false);
        }}
      />
    </>
  );
}

export default FadeInPostImage;
