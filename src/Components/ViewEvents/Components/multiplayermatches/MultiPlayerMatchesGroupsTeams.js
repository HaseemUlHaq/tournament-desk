import { Dropdown, Menu, Row, Col, Table } from "antd";
import React from "react";
import { Experience } from "../../../../common/sidebar";
import { AiFillSetting } from "react-icons/ai";
import useRoundsButtons from "../KO/useRoundsUtility/useRoundsButtons";
import { Truncate } from "../../../../common/Text/Truncate";

function MultiPlayerMatchesGroupsTeams({
  currentroundsgroupsdata,
  getOrdinalNum,
  active,
  setactive,
  currntgroupindex,
  loading,
  currentroundvariables,
  con,
  items,
  e
}) {
  const pagesise = 8;
  const { HistoryButtons } = useRoundsButtons();
  const Column = [
    {
      title: "Teams",
      dataIndex: "team",
      onCell: () => {
        return {
          style: { color: "var(--blue)" },
          key: new Date().getMilliseconds()
        };
      },

      render: (_, record) => (
        <Truncate text={record?.team?.name} className="tableteamname" key={new Date().getTime()} />
      )
    }
  ];

  return (
    <>
      <h1 className="ceheading">
        {currentroundsgroupsdata?.[0]?.nameofRound
          ? `${currentroundsgroupsdata?.[0]?.nameofRound} `
          : `Round ${currntgroupindex?.currentourndindex + 1}`}{" "}
        Groups and Teams
      </h1>
      <HistoryButtons origin={"multiplayer"} loading={loading} />
      <Row
        className="formorganizer"
        style={{
          padding: "1rem",
          gap: ".5rem",
          justifyContent: "flex-end",
          userSelect: !con ? "none" : undefined,
          opacity: !con ? 0 : 1
        }}>
        <div ref={e}>
          <Dropdown
            placement="bottomLeft"
            getPopupContainer={() => e.current}
            overlay={<Menu items={items} />}
            trigger={["click"]}>
            <AiFillSetting className="settingsicon" />
          </Dropdown>
        </div>
      </Row>

      <Row
        justify="center"
        className="formorganizer"
        style={{ display: loading ? "none" : undefined }}>
        <Col
          xl={6}
          lg={7}
          xs={24}
          sm={24}
          md={24}
          className="experiencecol"
          style={{ paddingBlock: "1.5%" }}>
          {currentroundsgroupsdata
            ? currentroundsgroupsdata.map((e, index) => (
                <React.Fragment key={index}>
                  {e?.matches
                    ?.filter((match) => match.isFinalStanding !== true)
                    .map((match, mindex) => {
                      // just return a single match from each group to show the teams in that group
                      if (mindex === 0) {
                        return (
                          <Experience
                            key={mindex}
                            data={match}
                            e={e}
                            getOrdinalNum={getOrdinalNum}
                            active={active}
                            setactive={setactive}
                            groupOnly={true}
                          />
                        );
                      }
                    })}
                </React.Fragment>
              ))
            : null}
        </Col>
        <Col
          xl={18}
          lg={17}
          xs={24}
          sm={24}
          md={24}
          style={{ padding: "1.5% 2%" }}
          className="ceinputformpadding">
          <h2
            style={{
              borderBottom: "1px solid  #282828",
              paddingBottom: "5px"
            }}>
            Teams in Group
          </h2>
          {currentroundsgroupsdata?.map((e, i) => {
            return e?.matches?.map((match, mindex) => {
              return (
                i === currntgroupindex?.gindex &&
                currntgroupindex?.submatchindex === mindex && (
                  <Table
                    id="scoreTable"
                    title={() => {
                      return (
                        <div className="tabletitlerow">
                          <div className="tableTitle">{` Group  ${i + 1} Teams`}</div>
                        </div>
                      );
                    }}
                    key={`Group${i + 1}-${mindex}`}
                    scroll={{ x: 400 }}
                    style={{
                      paddingTop: e?.length < pagesise ? "20px" : "30px",
                      paddingBottom: e?.length < pagesise ? "50px" : null
                    }}
                    columns={Column}
                    dataSource={match?.table?.map((e, i) => {
                      if (match?.isFinalStanding && i < currentroundvariables?.qualifyingteams) {
                        return { ...e, key: i, Q: true };
                      }
                      return { ...e, key: i };
                    })}
                    size="middle"
                    pagination={{
                      total: e?.length,
                      defaultCurrent: 1,
                      defaultPageSize: pagesise,
                      hideOnSinglePage: true,
                      style: { margin: "50px 0 10px auto" }
                    }}
                    className="tablesBoxShadow scrollAble"
                  />
                )
              );
            });
          })}
        </Col>
      </Row>
    </>
  );
}

export default MultiPlayerMatchesGroupsTeams;
