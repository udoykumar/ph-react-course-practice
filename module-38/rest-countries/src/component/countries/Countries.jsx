import React, { use, useState } from "react";
import Country from "../country/Country";

const Countries = ({ countriesPromise }) => {
  const [visitedCountries, setVisitedCountries] = useState([]);
  const [visitedFlags, setVisitedFlag] = useState([]);
  const handleVisitedCountries = (country) => {
    console.log("visited countries", country);
    const newVisitedCountry = [...visitedCountries, country];
    setVisitedCountries(newVisitedCountry);
  };

  const handleVisitedFlags = (flag) => {
    const newVisitedFlag = [...visitedFlags, flag];
    console.log(newVisitedFlag);
    setVisitedFlag(newVisitedFlag);
  };
  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;
  // console.log(countries);
  return (
    <div>
      <h1>in the Countries {countries.length} </h1>
      <h3>Total country:{visitedCountries.length} </h3>
      <h3>Total flag: {visitedFlags.length}</h3>
      <div className="show-flag">
        {visitedFlags.map((flag, index) => (
          <img key={index} src={flag} alt="flag no found" />
        ))}
      </div>
      <ol>
        {visitedCountries.map((country) => (
          <li key={country.cca3.cca3}>{country?.name.common}</li>
        ))}
      </ol>
      <div className="countries">
        {countries.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            handleVisitedCountries={handleVisitedCountries}
            handleVisitedFlags={handleVisitedFlags}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
