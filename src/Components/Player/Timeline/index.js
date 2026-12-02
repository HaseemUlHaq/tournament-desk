import React, { Fragment } from "react";
import { Col, Row } from "antd";
import DiscussionPlayer from "./DiscussionPlayer";
import RightBar from "../../../common/righbar";
import ScrollToTop from "../../../common/cards/ScrollToTop";
import { PROFILE } from "../../../Store/Features/ProfileSlice";
import { useSelector } from "react-redux";
import { ROLES } from "../../../Config/helpers/constants";

const Profile = () => {
  const id = useSelector(PROFILE);

  return (
    <Fragment>
      <ScrollToTop />
      <Row justify="center" className="rowPadding">
        <Col
          xs={{ span: 24, order: 3 }}
          sm={{ span: 24, order: 3 }}
          md={{ span: 24, order: 3 }}
          lg={{ span: 15, order: 2 }}>
          {id?._id ? <DiscussionPlayer /> : null}
        </Col>
        <RightBar current={ROLES.player} />
      </Row>
    </Fragment>
  );
};

export default Profile;
