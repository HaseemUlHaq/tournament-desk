import { Tabs } from "antd";
import React, { useState } from "react";

const { TabPane } = Tabs;

const ScrollableTabs = () => {
  const [currentTab, setCurrentTab] = useState(0);
  const handleWheel = (e) => {
    if (e.deltaY > 0) {
      if (currentTab < 4) {
        setCurrentTab((e) => e + 1);
      }
    } else {
      if (currentTab > 0) {
        setCurrentTab((e) => e - 1);
      }
    }
  };

  const handleTouch = (e) => {
    if (e.changedTouches[1]) {
      if (e.changedTouches[0].clientY > e.changedTouches[1].clientY) {
        if (currentTab < 4) {
          setCurrentTab((e) => e + 1);
        }
      } else {
        if (currentTab > 0) {
          setCurrentTab((e) => e - 1);
        }
      }
    }
  };

  const onChange = (e) => {
    console.log(e);
    setCurrentTab(e);
  };

  const handleEvent = (e) => {
    if (e.type === "wheel") {
      handleWheel(e);
    } else if (e.type === "touchmove") {
      handleTouch(e);
    }
  };

  return (
    <Tabs
      moreIcon={null}
      onChange={onChange}
      defaultActiveKey={0}
      onTouchMove={handleEvent}
      activeKey={`${currentTab}`}
      style={{ padding: "200px 5px 5px 5px" }}>
      <TabPane tab="Tab 1" key="0" style={{ display: "none" }}></TabPane>
      <TabPane tab="Tab 2" key="1" style={{ display: "none" }}></TabPane>
      <TabPane tab="Tab 3" key="2" style={{ display: "none" }}></TabPane>
      <TabPane tab="Tab 4" key="3" style={{ display: "none" }}></TabPane>
      <TabPane tab="Tab 5" key="4" style={{ display: "none" }}></TabPane>
    </Tabs>
  );
};

export default ScrollableTabs;
