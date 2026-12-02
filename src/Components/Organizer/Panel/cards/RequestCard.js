import React, { Fragment, useState } from "react";
import { Image, Button } from "antd";
import { KEYS } from "../../../../Config/Keys";

import { CancelOrDeletePanelRequest, AcceptPanelRequest } from "../../../../Config/API/panel";
import { error, success } from "../../../../common/Alerts/Message";
import Swal from "sweetalert2";
const RequestCard = ({ panel, setpanel, memberParent }) => {
  const [visible, setVisible] = useState(false);
  const cancelRequest = async () => {
    if (panel?._id) {
      Swal.fire({
        icon: "warning",
        title: "Are you sure you want to Reject the request!",
        showCancelButton: true,
        cancelButtonColor: "var(--red)",
        confirmButtonText: "Reject Request"
      }).then(async (e) => {
        if (e.isConfirmed) {
          try {
            const response = await CancelOrDeletePanelRequest({ id: panel._id });
            const dataa = await response.json();
            console.log(dataa);
            if (dataa.type === "success") {
              success("Request Rejected!");
            } else {
              error(dataa?.result);
            }
          } catch (e) {
            console.log(e);
            error("An error occured");
          }
        }
      });
    } else {
      error("no Member id found! try again later");
    }
  };
  const acceptRequest = async () => {
    if (panel?._id && memberParent) {
      Swal.fire({
        icon: "warning",
        text: "Are you sure you want to Accept the request!",
        showCancelButton: true,
        cancelButtonColor: "var(--red)",
        confirmButtonText: "Accept Request"
      }).then(async (e) => {
        if (e.isConfirmed) {
          try {
            const response = await AcceptPanelRequest({
              id: panel._id,
              panelId: memberParent
            });
            const dataa = await response.json();
            console.log(dataa);
            if (dataa.type === "success") {
              success("Request Accepted!");
              setpanel(dataa.dataa);
            } else {
              error(dataa?.result);
            }
          } catch (e) {
            console.log(e);
            error("An error occured");
          }
        }
      });
    } else {
      error("no Member id found! try again later");
    }
  };
  return (
    <Fragment>
      <div className="pomemberShadow">
        <div className="popadd">
          <img
            className="poprofilepic"
            onErrorCapture={(e) => {
              e.currentTarget.src = "/images/profilepic.png";
            }}
            src={KEYS.API + "/" + panel?.organizer?.profilepic}
            onClick={() => setVisible(true)}
            height="100px"
            width="100px"
            alt="img"></img>
        </div>
        <div style={{ display: "none" }}>
          <Image
            preview={{
              visible: visible,
              onVisibleChange: (vis) => setVisible(vis)
            }}
            src="/images/profilepic.png"
            height="150px"
            width="150px"></Image>
        </div>

        <p className="namepo">{panel?.organizer?.name || "dummy name"}</p>
        <div className="pobuttons">
          <Button className="rejpo" type="primary" onClick={cancelRequest}>
            Reject
          </Button>
          <Button className="accpo" type="primary" onClick={acceptRequest}>
            Accept
          </Button>
        </div>
      </div>
    </Fragment>
  );
};

export default RequestCard;
