import { Tabs } from "antd";
import React, { useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useLocation, useParams } from "react-router-dom";

import {
  setroundvariables,
  load,
  unload,
  isLoading,
  setMatchObj,
  seteventcomplete,
  setcurrentgroupindex
} from "../../../../Store/Features/MatchesSlice";

import { MultiplayerScheduleGetData } from "../../../../Config/API/multiplayerSchedule";
import { Info, error } from "../../../../common/Alerts/Message";
import Loader from "../../../../common/cards/Loader";
import { useState } from "react";
import MultiPlayerMatchesStandingsTab from "./MultiPlayerMatchesStandingsTab";
import MultiplayerMatchTimings from "./MultiplayerMatchTimings";
import MultiPlayerMatchesGroupsTeams from "./MultiPlayerMatchesGroupsTeams";

const Multiplayermatches = () => {
  const [isPublished, setIsPublished] = useState(false);
  const [eventRounds, setEventRounds] = useState(null);
  const Matches = useSelector((state) => state.matches.matches);
  const roundvariables = useSelector((state) => state.matches?.roundvariables);
  // const eventcomplete = useSelector((state) => state.matches.eventcomplete);

  const currntgroupindex = useSelector((state) => state.matches.currntgroupindex);
  const currentroundvariables = roundvariables?.[currntgroupindex?.currentourndindex];

  const loading = useSelector(isLoading);
  const [active, setactive] = useState("1 - 1st Match");

  const dispatch = useDispatch();
  const { state } = useLocation();
  const { id } = useParams();
  const e = useRef(null);

  // const { sorteddata } = useSortedpoints()

  // var columns = [];
  // if (eventcomplete) {
  //   columns = QualifyingColumn;
  // } else columns = Column;

  const get = async () => {
    try {
      const res = await MultiplayerScheduleGetData({ eventId: state?._id || id });
      const data = await res.json();
      const publishedData = data?.result?.isPublished;
      // check if the round was published
      setEventRounds(data?.result?.rounds || []);

      if (publishedData && publishedData?.rounds?.length > 0) {
        setIsPublished(true);
      } else {
        setIsPublished(false);
      }
      dispatch(setMatchObj({ matches: publishedData }));
      dispatch(setroundvariables(publishedData?.roundvariables));
      dispatch(seteventcomplete(data?.result?.complete));

      dispatch(
        setcurrentgroupindex({
          ...currntgroupindex,
          currentourndindex: publishedData?.currentround
        })
      );
      dispatch(unload());
    } catch (e) {
      console.log(e);
      error(e.message);
      dispatch(unload());
    }
  };

  useEffect(() => {
    dispatch(load());
    get();
  }, []);

  useEffect(() => {
    let getFirstGroup = null;
    let overAllScoreIndex = null;
    let find = null;
    let string = null;
    // set overall score table to show as default
    if (Matches?.rounds) {
      getFirstGroup = Matches?.rounds[currntgroupindex?.currentourndindex]?.filter(
        (round) => round?.groupno === 0
      )?.[0];
      overAllScoreIndex = getFirstGroup
        ? getFirstGroup?.matches?.findIndex((match) => match.isFinalStanding === true)
        : null;

      if (overAllScoreIndex) {
        find = getFirstGroup?.matches?.findIndex(
          (match) => match?._id === getFirstGroup?.matches?.[overAllScoreIndex]?._id
        );
        string = `${getFirstGroup?.groupno + 1 + " - " + getOrdinalNum?.(find + 1)}`;
      }
    }

    dispatch(
      setcurrentgroupindex({
        ...currntgroupindex,
        gindex: 0,
        submatchindex: overAllScoreIndex || 0
      })
    );

    setactive(string || "1 - 1st Match");
  }, [currntgroupindex?.currentourndindex]);

  function getOrdinalNum(num) {
    return (
      num +
      (num % 100 === 11 || num % 100 === 12 || num % 100 === 13
        ? "th Match"
        : num % 10 === 1
        ? "st Match"
        : num % 10 === 2
        ? "nd Match"
        : num % 10 === 3
        ? "rd Match"
        : "th Match")
    );
  }

  const currentroundsgroupsdata = Matches?.rounds?.[currntgroupindex?.currentourndindex]?.map(
    (e, i) => {
      const obj = e;
      return {
        key: i,
        ...obj
      };
    }
  );

  const nextr = Matches?.rounds?.[currntgroupindex?.currentourndindex + 1];
  const prevr = Matches?.rounds?.[currntgroupindex?.currentourndindex - 1];

  const items = [
    {
      label: (
        <div
          onClick={() => {
            if (!prevr) return Info("No round found");
            dispatch(
              setcurrentgroupindex({
                ...currntgroupindex,
                currentourndindex: currntgroupindex.currentourndindex - 1
              })
            );
          }}>
          Previous Round
        </div>
      ),
      key: "pre"
    },
    {
      label: (
        <div
          onClick={() => {
            if (!nextr) return Info("No round found");
            dispatch(
              setcurrentgroupindex({
                ...currntgroupindex,
                currentourndindex: currntgroupindex.currentourndindex + 1
              })
            );
          }}>
          Next Round
        </div>
      ),
      key: "next"
    }
  ];

  if (currntgroupindex?.currentourndindex !== Matches?.currentround) {
    items.push({
      label: (
        <div
          onClick={() => {
            dispatch(
              setcurrentgroupindex({
                ...currntgroupindex,
                currentourndindex: Matches?.currentround
              })
            );
          }}>
          Goto Current Round
        </div>
      ),
      key: "current"
    });
  }

  const con = (nextr || prevr) && !loading;

  const tabItems = [
    {
      key: "1",
      label: "Matches Time",
      children: <MultiplayerMatchTimings rounds={eventRounds} />
    },
    {
      key: "2",
      label: "Groups",
      children: (
        <MultiPlayerMatchesGroupsTeams
          active={active}
          currentroundsgroupsdata={currentroundsgroupsdata}
          currentroundvariables={currentroundvariables}
          currntgroupindex={currntgroupindex}
          getOrdinalNum={getOrdinalNum}
          loading={loading}
          setactive={setactive}
          con={con}
          items={items}
          e={e}
        />
      )
    },
    {
      key: "3",
      label: "Standings",
      disabled: isPublished ? false : true,
      children: (
        <MultiPlayerMatchesStandingsTab
          active={active}
          currentroundsgroupsdata={currentroundsgroupsdata}
          currentroundvariables={currentroundvariables}
          currntgroupindex={currntgroupindex}
          getOrdinalNum={getOrdinalNum}
          loading={loading}
          setactive={setactive}
          con={con}
          items={items}
          e={e}
        />
      )
    }
  ];

  if (loading) {
    return <Loader noShadow />;
  }

  return (
    <>
      <Tabs className="mt-5 " defaultActiveKey={isPublished ? "2" : "1"} items={tabItems} />;
    </>
  );
};

export default Multiplayermatches;
