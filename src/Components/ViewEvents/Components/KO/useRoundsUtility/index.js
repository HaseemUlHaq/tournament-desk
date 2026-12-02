import { Seed, SeedItem, SeedTeam, SingleLineSeed } from "react-brackets";
import React, { Fragment } from "react";
import moment from "moment";
import { useContext } from "react";
import { ROUNDES } from "../../../../../Store/Features/kobracketslice";
import { useSelector } from "react-redux";

export const useRoundsUtility = () => {
  const rounds = useSelector(ROUNDES);
  const IsAgainMatch = useSelector((state) => state.ko.againMatch);

  const SeedObjectContext = React.createContext();

  const SeedObjectsProvider = ({ seed, children }) => {
    const team1 = seed?.match?.team1;
    const team2 = seed?.match?.team2;
    const M_id = seed?.match?._id;

    const winner = seed?.match?.win;
    const isBYE1 = seed?.match?.isBYE1;
    const isBYE2 = seed?.match?.isBYE2;
    const ShowOneBye = isBYE1 && isBYE2;

    const includes1 = winner === team1?._id && team1 !== undefined;
    const includes2 = winner === team2?._id && team2 !== undefined;
    const includesBYE = isBYE1 || isBYE2;

    const isWinner = includes1 || includes2;
    const isLast = rounds?.length === seed?.roundIndex;

    const object = {
      start: seed?.start,
      end: seed?.end,
      includesBYE,
      ShowOneBye,
      includes1,
      includes2,
      isWinner,
      isBYE1,
      isBYE2,
      isLast,
      team1,
      team2,
      M_id
    };
    return (
      <SeedObjectContext.Provider value={{ ...object }}>{children}</SeedObjectContext.Provider>
    );
  };

  // seed Teams component Wrapper ,parent of 2 teams
  const SeedTeamsComponent = () => {
    const {
      team1,
      team2,
      isLast,
      isBYE1,
      isBYE2,
      isWinner,
      includes1,
      includes2,
      ShowOneBye,
      includesBYE
    } = useContext(SeedObjectContext);

    return (
      <div className="seedItemTeamWrapper">
        {/* {children} */}
        {ShowOneBye ? (
          <Fragment>
            <SeedTeamWrapper ShowOneBye={ShowOneBye} />
          </Fragment>
        ) : (
          <Fragment>
            <SeedTeamWrapper
              team={team1}
              isBYE={isBYE1}
              isLast={isLast}
              condw={includes1}
              condl={includes2}
              isWinner={isWinner}
              includesBYE={includesBYE}
              wonusingBYE={(isBYE1 && team2) || (isBYE2 && team1)}
            />
            <SeedTeamWrapper
              team={team2}
              isBYE={isBYE2}
              isLast={isLast}
              condw={includes2}
              condl={includes1}
              isWinner={isWinner}
              includesBYE={includesBYE}
              condition={team2 === "loser"}
              wonusingBYE={(isBYE1 && team2) || (isBYE2 && team1)}
            />
          </Fragment>
        )}
      </div>
    );
  };

  // single teams ,child
  const SeedTeamWrapper = ({
    team,
    condw,
    condl,
    isBYE,
    isLast,
    isWinner,
    condition,
    ShowOneBye,
    includesBYE,
    wonusingBYE
  }) => {
    if (condition || (wonusingBYE && isBYE)) return null;
    return (
      <SeedTeam className={`seedTeam ${wonusingBYE ? "seedTeamCol" : ""}`}>
        <span>{isBYE || ShowOneBye ? "BYE" : team?.name || "T.B.D"}</span>

        <span style={{ display: isLast || !isWinner ? "none" : undefined }}>
          {wonusingBYE ? <p className="seedTeamStatus Winner">( won using BYE)</p> : null}
          <Fragment>
            {!includesBYE ? (
              <Fragment>
                {condw ? <span className="seedTeamStatus Winner">(Winner)</span> : null}
                {condl ? <span className="seedTeamStatus Loser">(Loser)</span> : null}
              </Fragment>
            ) : null}
          </Fragment>
        </span>
      </SeedTeam>
    );
  };

  // SeedItem Date
  const SeedDateComponent = () => {
    const { start, team2 } = useContext(SeedObjectContext);
    return (
      <div
        style={{
          opacity: team2 === "loser" ? "0" : "1"
        }}
        className="seedItemDate">
        {team2 !== "loser"
          ? new Date(start).toDateString() +
            "  " +
            new Date(start).toLocaleTimeString() +
            " - " +
            moment(start).fromNow()
          : moment(new Date()).fromNow()}
      </div>
    );
  };

  const CustomSeed = ({ seed, breakpoint, roundIndex }) => {
    return (
      <Seed className="Seed" mobileBreakpoint={breakpoint}>
        <SeedObjectsProvider seed={{ ...seed, roundIndex }}>
          <SeedItem className="seedItem">
            <SeedTeamsComponent />
          </SeedItem>
          <SeedDateComponent />
        </SeedObjectsProvider>
      </Seed>
    );
  };

  const CustomSeed2 = ({ seed, breakpoint, roundIndex }) => {
    const isLineConnector = roundIndex === 0 || roundIndex % 2 === 0;

    const Wrapper = isLineConnector ? SingleLineSeed : Seed;
    return (
      <Wrapper className="Seed" mobileBreakpoint={breakpoint}>
        <SeedObjectsProvider seed={{ ...seed, roundIndex }}>
          <SeedItem className="seedItem">
            <SeedTeamsComponent />
          </SeedItem>
          <SeedDateComponent />
        </SeedObjectsProvider>
      </Wrapper>
    );
  };
  const CustomSeed3 = ({ seed, breakpoint, roundIndex }) => {
    const finalistr = useSelector((state) => state.ko.finalistbrackets);
    const isLineConnector =
      (roundIndex === 0 || roundIndex === 1) && finalistr.length - 1 !== roundIndex;
    const Wrapper = isLineConnector ? SingleLineSeed : Seed;

    if (!IsAgainMatch && roundIndex === 1) return null;
    return (
      <Wrapper
        className={`Seed ${!IsAgainMatch ? "removeLine" : null}`}
        mobileBreakpoint={breakpoint}>
        <SeedObjectsProvider seed={{ ...seed, roundIndex }}>
          <SeedItem className="seedItem">
            <SeedTeamsComponent />
          </SeedItem>
          <SeedDateComponent />
        </SeedObjectsProvider>
      </Wrapper>
    );
  };
  return { CustomSeed, CustomSeed2, CustomSeed3 };
};
