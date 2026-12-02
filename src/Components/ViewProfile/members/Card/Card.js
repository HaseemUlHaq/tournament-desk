import React, { Fragment, useEffect, useState } from "react";
import { Card } from "antd";
import { useNavigate } from "react-router-dom";
import { KEYS } from "../../../../Config/Keys";
import moment from "moment";
import { fallbackcover, loadimage } from "../../../../common/Utils";

const { Meta } = Card;
const TeamsCard = ({ data }) => {
  const [loading, setloading] = useState(true);
  const navigate = useNavigate();
  const team = {
    _id: data._id,
    name: data.name,
    coverpic: data.coverpic,
    profilepic: data.profilepic
  };

  useEffect(() => {
    loadimage(KEYS.API + "/" + data?.profilepic, setloading);
  }, []);
  return (
    <Fragment>
      <div
        className="pomemberShadow TPcard"
        style={{
          width: "100%",
          minWidth: "220px",
          cursor: "pointer"
        }}
        onClick={() => {
          if (!loading) {
            localStorage.setItem("team", JSON.stringify(team));
            navigate(`/player/team/${data?._id}/home`);
          }
        }}>
        <Card
          loading={loading}
          bordered={false}
          style={{
            padding: 3,
            height: "auto",
            borderRadius: 10
          }}>
          <Meta
            style={{
              display: "grid",
              placeContent: "center",
              background: ""
            }}
            avatar={
              <img
                src={KEYS.API + "/" + data?.profilepic}
                onErrorCapture={(e) => (e.currentTarget.src = fallbackcover)}
                alt=""
                style={{
                  width: 100,
                  height: 100,
                  objectFit: "cover",
                  marginBottom: "15px",
                  borderRadius: "50%"
                }}
              />
            }
          />
          <div className="additional">
            <h4 style={{ fontWeight: "550" }}>
              {String(data?.name).length >= 25 ? data?.name.substring(0, 25) + " ..." : data?.name}
            </h4>
            <p className="timelineslotscolor" style={{ margin: ".4rem auto 0 auto" }}>
              {data?.typeofsports}
            </p>
            <p
              style={{
                fontSize: "1.1rem",
                marginBottom: "0"
              }}>
              {String(data?.nameofsports).toUpperCase()}
            </p>
            <small className="timelineredtext" style={{ margin: ".4rem auto 0 auto" }}>
              {"Created " + moment(data?.createdAt).fromNow() + " at " + data?.location}
            </small>
          </div>
        </Card>
      </div>
    </Fragment>
  );
};

export default TeamsCard;
