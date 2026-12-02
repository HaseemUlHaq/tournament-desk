import { Dropdown, Menu, Row, Col, Collapse, Table } from "antd";
import React from "react";
import { Experience } from "../../../../common/sidebar";
const { Panel } = Collapse;
import { QualifyingColumn, Column } from "../../cards/columns/multiplayer";
import { AiFillSetting } from "react-icons/ai";
import useRoundsButtons from "../KO/useRoundsUtility/useRoundsButtons";

function MultiPlayerMatchesStandingsTab({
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

  return (
    <>
      <h1 className="ceheading">
        {currentroundsgroupsdata?.[0]?.nameofRound
          ? `${currentroundsgroupsdata?.[0]?.nameofRound} `
          : `Round ${currntgroupindex?.currentourndindex + 1}`}{" "}
        Matches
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
          {/* remove collapse if their is only one group */}
          {currentroundsgroupsdata ? (
            currentroundsgroupsdata.length > 1 ? (
              <Collapse bordered={false} accordion>
                {currentroundsgroupsdata.map((e, index) => (
                  <React.Fragment key={index}>
                    <Panel header={`Group ${e?.groupno + 1}`}>
                      {/* get final score and show it on top */}
                      {e?.matches
                        ?.filter((final) => final?.isFinalStanding === true)
                        ?.map((fMatch, fIndex) => {
                          if (
                            e?.matches?.filter((final) => final?.isFinalStanding === true).length >
                            0
                          ) {
                            return (
                              <Experience
                                key={fIndex}
                                data={fMatch}
                                e={e}
                                getOrdinalNum={getOrdinalNum}
                                active={active}
                                setactive={setactive}
                              />
                            );
                          }
                        })}
                      {/* show rest of the matches except the final */}
                      {e?.matches
                        ?.filter((m) => !m?.isFinalStanding)
                        .map((match, mindex) => (
                          <Experience
                            key={mindex}
                            data={match}
                            e={e}
                            getOrdinalNum={getOrdinalNum}
                            active={active}
                            setactive={setactive}
                          />
                        ))}
                    </Panel>
                  </React.Fragment>
                ))}
              </Collapse>
            ) : (
              currentroundsgroupsdata.map((e, index) => (
                <React.Fragment key={index}>
                  {e?.matches?.length > 2
                    ? e?.matches?.map((match, mindex) => (
                        <Experience
                          key={mindex}
                          data={match}
                          e={e}
                          getOrdinalNum={getOrdinalNum}
                          active={active}
                          setactive={setactive}
                        />
                      ))
                    : // if the group has only two matches it means one is the final score in that case only show single match results
                      e?.matches
                        ?.filter((match) => !match.isFinalStanding === true)
                        .map((match, mindex) => (
                          <Experience
                            key={mindex}
                            data={match}
                            e={e}
                            getOrdinalNum={getOrdinalNum}
                            active={active}
                            setactive={setactive}
                            finalMatch={true}
                          />
                        ))}
                </React.Fragment>
              ))
            )
          ) : null}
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
            Standings
          </h2>
          {currentroundsgroupsdata?.map((e, i) => {
            return e?.matches?.map((match, mindex) => {
              return (
                i === currntgroupindex?.gindex &&
                currntgroupindex?.submatchindex === mindex && (
                  <Table
                    title={() => {
                      return (
                        <div className="tabletitlerow" id="scoreTable">
                          {/* if  is final score show final score title else match no */}
                          {match?.isFinalStanding ? (
                            <div className="tableTitle">{` Group  ${i + 1} Overall Score`}</div>
                          ) : (
                            <div className="tableTitle">{` Group  ${i + 1} - ${getOrdinalNum(
                              mindex + 1
                            )}`}</div>
                          )}
                        </div>
                      );
                    }}
                    key={`Group${i + 1}-${mindex}`}
                    scroll={{ x: 400 }}
                    style={{
                      paddingTop: e?.length < pagesise ? "20px" : "30px",
                      paddingBottom: e?.length < pagesise ? "50px" : null
                    }}
                    // show normal columns for other matches and qualifying for overall
                    columns={match?.isFinalStanding ? QualifyingColumn : Column}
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

export default MultiPlayerMatchesStandingsTab;
