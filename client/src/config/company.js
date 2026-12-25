
import { divisionName } from "./divisions";

export const COMPANY = {
  name: "K H EXPORTS INDIA PRIVATE LIMITED",
  location: "RANIPET, VLR. DT.",
};

export const getCompanyDetails = (divisionCode) => ({
  name: COMPANY.name,
  unit: divisionCode
    ? divisionName(divisionCode).toUpperCase()
    : "DIVISION NOT ASSIGNED",
  location: COMPANY.location,
});
