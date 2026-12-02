import React from "react";
import { Image } from "antd";
function ImageCard({ src }) {
  return (
    <Image
      loading={"lazy"}
      width={"100%"}
      src={
        src ? src : "/images/fallbackImageCover.png"
      }
    />
  );
}

export default ImageCard;
