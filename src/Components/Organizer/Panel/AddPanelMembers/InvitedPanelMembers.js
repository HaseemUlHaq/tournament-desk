import React, { useEffect, useState } from "react";
import { Button, Skeleton, List, Avatar } from "antd";
const fakeDataUrl = (process.env.PUBLIC_URL || "") + "/demo-people.json";

function InvitedPanelMembers() {
  const [loading, setLoading] = useState(true);
  const [list, setList] = useState([]);
  // Modal
  useEffect(() => {
    fetch(fakeDataUrl)
      .then((res) => res.json())
      .then((res) => {
        setLoading(false);
        setList(res.results);
      });
  }, []);
  return (
    <React.Fragment>
      <List
        style={{ padding: "2.5% ", overflowX: "hidden" }}
        loading={{
          spinning: loading,
          size: "large"
        }}
        itemLayout={"horizontal"}
        dataSource={list}
        pagination={{
          total: list?.length,
          defaultCurrent: 1,
          defaultPageSize: 10,
          style: { marginTop: "50px" }
        }}
        grid={{
          gutter: [200, 30],
          column: 2,
          sm: 1,
          xs: 1,
          md: 1,
          lg: 2,
          xl: 2,
          xxl: 2
        }}
        renderItem={(item) => (
          <List.Item
            className="ListItem"
            style={{
              display: "flex",
              alignItems: "center ",
              flexWrap: "wrap",
              gap: "10px",
              minWidth: "250px !important"
            }}
            actions={[
              <Button
                className="addtocalendar"
                key="list-loadmore-edit"
                style={{
                  marginBottom: "unset",
                  minWidth: "100px",
                  height: "35px",
                  color: "black"
                }}
                disabled>
                Invited
              </Button>
            ]}>
            <Skeleton avatar title={false} loading={item.loading} active>
              <List.Item.Meta
                style={{
                  alignItems: "center",
                  gap: "10px"
                }}
                avatar={<Avatar src={item.picture.large} size="large" />}
                title={
                  <span style={{ fontWeight: "550" }}>
                    {String(item.name?.last).length <= 20
                      ? item.name?.last
                      : item.name?.last + "..."}
                  </span>
                }
              />
              {/* <div>content</div> */}
            </Skeleton>
          </List.Item>
        )}
      />
    </React.Fragment>
  );
}

export default InvitedPanelMembers;
