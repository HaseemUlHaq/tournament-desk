import React, { useEffect } from "react";
import { useState } from "react";
import { Image } from "antd";
import { fallbackcover } from "../Utils";

function FadeInImage({
  src,
  height,
  width,
  className,
  transition,
  fallaback,
  radius,
  radiusAll,
  full,
  bg,
  border,
  preview,
  margin,
  onClick
}) {
  const [loading, setloading] = useState(true);
  useEffect(() => {
    return () => {
      setloading(null);
    };
  }, []);
  return (
    <div
      style={{
        width: width ? width : "100%",
        position: "relative"
      }}>
      <div
        className="fadeimgloadingbg"
        style={{
          display: loading ? "block" : "none",
          background: bg ? bg : "#f8f8f8",
          minWidth: full ? "100%" : width ? width : "100%",
          minHeight: height !== undefined ? height : "120px",
          zIndex: "1",
          position: "absolute",
          left: "0",
          top: "0",
          margin: margin ? margin : "auto",
          borderRadius: radiusAll ? radiusAll : `${radius}px ${radius}px  0 0`,
          border: border ? "4px solid white" : undefined
        }}
      />
      {preview ? (
        <Image
          onClick={onClick}
          alt="img"
          width={"100%"}
          wrapperClassName={className ? className : undefined}
          wrapperStyle={{
            borderTopRightRadius: "8px",
            borderTopLeftRadius: "8px",
            zIndex: "1"
          }}
          className={className ? className : "timelineimage"}
          height={height ? height : "330px"}
          style={{
            width: width ? width : "100%",
            opacity: loading ? "0" : "1",
            transition: transition === null ? null : `all .${transition || 2}s`,
            objectPosition: "unset",
            height: height ? height : undefined,
            borderRadius: radiusAll ? radiusAll : `${radius}px ${radius}px  0 0`,
            margin: margin ? margin : "auto"
          }}
          src={src}
          onLoad={() => {
            setloading(false);
          }}
          onError={() => {
            setloading(false);
          }}
          fallback={fallaback || fallbackcover}
        />
      ) : (
        <img
          onClick={onClick}
          alt="img"
          className={className ? className : "timelineimage"}
          height={height ? height : "330px"}
          style={{
            opacity: loading ? "0" : "1",
            transition: transition === null ? null : `all .${transition || 2}s`,
            width: width ? width : "100%",
            objectFit: "cover",
            height: height ? height : undefined,
            borderRadius: radiusAll ? radiusAll : `${radius}px ${radius}px  0 0`,
            margin: margin ? margin : "auto"
          }}
          src={src}
          onLoad={() => {
            setloading(false);
          }}
          onError={(e) => {
            setloading(false);
            e.currentTarget.src = fallaback || fallbackcover;
          }}
        />
      )}
    </div>
  );
}

export default FadeInImage;
