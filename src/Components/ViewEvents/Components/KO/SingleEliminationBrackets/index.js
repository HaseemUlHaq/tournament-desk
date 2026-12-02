import { GetKnockOutEventData } from "../../../../../Config/API/events";
import useRoundsButtons from "../useRoundsUtility/useRoundsButtons";
import { error } from "../../../../../common/Alerts/Message";
import Loader from "../../../../../common/cards/Loader";

import {
  isLoading,
  setRoundes,
  load,
  ROUNDES,
  unload,
  activeround,
  setBYE
} from "../../../../../Store/Features/kobracketslice";
import { useRoundsUtility } from "../useRoundsUtility";
import { useDispatch, useSelector } from "react-redux";
import React, { Fragment, useEffect, useLayoutEffect } from "react";
import { useParams } from "react-router-dom";
import { Bracket } from "react-brackets";
import { Col, Row } from "antd";
import { useState } from "react";

const SingleEliminationBrackets = () => {
  const { id } = useParams();

  const dispatch = useDispatch();
  var Rounds = useSelector(ROUNDES);
  const loading = useSelector(isLoading);
  const activeRound = useSelector(activeround);

  const [korounds, setkorounds] = useState([]);

  // apicall for team replace
  const getroundes = async () => {
    try {
      dispatch(load());
      var response = null,
        data = null,
        values = {
          eventId: id,
          flag: "web"
        };
      response = await GetKnockOutEventData(values);
      data = await response.json();
      console.log(data);
      if (data.type === "success") {
        // if (data?.result) {
        // }
        dispatch(load());
        dispatch(setRoundes(data?.result));
        dispatch(setBYE(data?.data?.isBYE));
      } else {
        error(data?.result);
      }
      dispatch(unload());
    } catch (e) {
      dispatch(unload());
      console.log(e);
      error(e.message);
    }
  };

  const getroundname = (round) => {
    // 1:final
    // 2:semi-final
    // 4:qaurter-final
    // 8:round of 16
    // 16:round of 32
    if (round?.length === 1) return "Final";
    else if (round?.length === 2) return "Semi Final";
    else if (round?.length === 4) return "Quarter Final";
    else {
      const l = round?.length * 2;
      return "Rounds of " + l;
    }
  };

  useEffect(() => {
    if (Rounds?.length > 0) {
      const final = Rounds[Rounds?.length - 1][0];
      if (final?.match?.win !== "") {
        let team1 =
          final?.match?.win === final?.match?.team1?._id
            ? final?.match?.team1
            : final?.match?.team2;
        var obj = { match: { team1, team2: "loser", win: team1?._id } };
      }
      let r = Rounds?.map((e) => {
        const name = getroundname(e);
        return { title: name, seeds: [...e] };
      });
      if (String(final?.match?.win || "").length > 10) r.push({ title: "Winner", seeds: [obj] });

      setkorounds(r);
    }
  }, [Rounds, activeRound, dispatch]);

  useLayoutEffect(() => {
    getroundes();
    return () => {
      setkorounds([]);
    };
  }, []);

  const { CustomSeed } = useRoundsUtility();
  const { HistoryButtons } = useRoundsButtons();

  const bye = useSelector((state) => state.ko.isBYE);
  return (
    <Fragment>
      <h1 className="ceheading">
        Knock out Matches
        {bye ? <p className="SubHeading">(BYE)</p> : null}
      </h1>
      <HistoryButtons origin={"knockouts"} loading={loading} />
      <Row className={`formorganizer kobracketsRow ${loading ? " rowloadingevent" : null}`}>
        {loading ? <Loader noShadow /> : null}
        <Col style={{ display: loading ? "none" : null }} span={24}>
          <Bracket
            roundClassName="BracketRound"
            bracketClassName={`Brackets`}
            rounds={korounds}
            renderSeedComponent={CustomSeed}
            swipeableProps={{
              className: "react-brackets-mobile SmallScroll"
            }}
          />
        </Col>
      </Row>
    </Fragment>
  );
};

export default SingleEliminationBrackets;
