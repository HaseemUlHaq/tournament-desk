import React from "react";
import MatchesCard from "./MatchesCard";
import HistoryMatchCard from "./HistoryMatchCard";

function MatchCardWrapper({
  item,
  index,
  history, //index of this element
  SwappedEle, //API loading, Skeleton Loading
  Orderloading, //loading while swapping,Button Loading
  sortedpoints
}) {
  return history ? (
    <HistoryMatchCard item={item} index={index} />
  ) : (
    <MatchesCard
      item={item}
      index={index}
      SwappedEle={SwappedEle}
      Orderloading={Orderloading}
      sortedpoints={sortedpoints}
    />
  );
}

export default MatchCardWrapper;
