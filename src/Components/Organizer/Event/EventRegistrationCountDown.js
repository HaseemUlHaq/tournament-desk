import React from "react";
import { Statistic } from "antd";

const { Countdown } = Statistic;

const EventRegistrationCountDown = ({ registrationEndDate }) => {
  return (
    <div className="eventcounter">
      <span className="countdown-text">Registration end in</span>
      <Countdown value={registrationEndDate} format="HH:mm:ss" className="countdown-timer" />
    </div>
  );
};

export default EventRegistrationCountDown;
