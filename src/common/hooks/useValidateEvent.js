import { error } from "../Alerts/Message";

export const useValidateEvent = () => {
  const validate = (values) => {
    if (String(values?.name).trim().length === 0 || values?.name === null)
      return error("Add Event Name");
    if (String(values?.nameofsports).trim().length === 0 || values?.nameofsports === null)
      return error("Select Sports Name");

    if (values?.startDate === null || !values?.startDate) return error("Select Starting Date");
    if (values?.deadline === null || !values?.deadline) return error("Select Deadline");
    if (values?.endDate === null) return error("Select Ending Date");
    if (
      String(values?.startDate).trim().length === 0 ||
      String(values?.deadline).trim().length === 0 ||
      String(values?.endDate).trim().length === 0
    )
      return error("Please Select Starting date, ending date and deadline properly");
    if (new Date(values?.startDate) > new Date(values?.endDate))
      return error("Ending Date should be greater than starting date");
    if (new Date(values?.deadline) > new Date(values?.startDate))
      return error("Deadline should be less than or equal to starting date");
    if (new Date(values?.deadline) > new Date(values?.endDate))
      return error("Deadline should be smaller than or equal to ending date");
    if (values?.location === null) return error("select any location");

    if (values?.typeofmatch === "doubleelimination") {
      if (!values?.minParicipents || values?.minParicipants < 4) {
        return error("Minimum 4 Participents are required");
      }
    } else {
      if (!values?.minParicipents || values?.minParicipants < 2) {
        return error("Minimum 2 Participents are required");
      }
    }
    if (values?.maxParicipents && values?.maxParicipents < values?.minParicipents)
      return error(
        "Max Participents should not be smaller than minimum participents. Either Remove it or choose something greater than minimum participents"
      );
    if (String(values?.awards).trim().length === 0) {
      return error("Awards Can't be empty");
    }
    if (String(values?.rules).trim().length === 0) {
      return error("Rules Can't be empty");
    }
    if (values?.maxParicipents) {
      if (parseInt(values?.minParicipents) > parseInt(values?.maxParicipents))
        return error("Minimum participents can't exceed max participents");
    }
    if (String(values?.gamemod)?.trim()?.length === 0) {
      return error("Select Game Mode Properly");
    }
    if (
      String(values?.name).trim().length > 0 &&
      String(values?.location).trim().length > 0 &&
      String(values?.typeofsports).trim().length > 0 &&
      String(values?.nameofsports).trim().length > 0 &&
      String(values?.typeofmatch).trim().length > 0 &&
      String(values?.rules).trim().length > 0 &&
      values?.coordinate?.latitude &&
      values?.coordinate?.longitude &&
      values?.file.preview
    ) {
      return true;
    } else {
      error("Some fields are empty!");
      return false;
    }
  };
  return { validate };
};
