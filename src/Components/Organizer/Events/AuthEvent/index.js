import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import useVariables from "../../../common/hooks/useVariables";

function AuthEvent() {
  const { FLAG, PID, panelid } = useVariables();
  const navigate = useNavigate();

  useEffect(() => {
    console.log(FLAG, PID, panelid);
    if (!FLAG || !PID || !panelid) {
      navigate("/organizer/panels");
    }
  }, [FLAG, PID, navigate, panelid]);
  if (FLAG && PID) return <Outlet />;
  return null;
}

export default AuthEvent;
