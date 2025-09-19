import React, { useState } from "react";
import "./Country.css";
const Country = ({ country, handleVisitedCountries, handleVisitedFlags }) => {
  const [visited, setVisited] = useState(false);
  const handleVisited = () => {
    // if (visited) {
    //   setVisited(false);
    // } else {
    //   setVisited(true);
    // }

    setVisited(visited ? false : true);
    handleVisitedCountries(country);
  };
  return (
    <div className={`countryContainer ${visited && "country-visited"}`}>
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <h3>Name: {country.name.common} </h3>
      <p>Population:{country.population.population}</p>
      <p>
        Area: {country.area.area}{" "}
        {country.area.area > 30000 ? "Big Country" : "Small Country"}{" "}
      </p>
      <div className="button">
        <button onClick={handleVisited} className="btn">
          {visited ? "Visited" : "Not Visited"}
        </button>
        <button
          onClick={() => handleVisitedFlags(country.flags.flags.png)}
          className="btn"
        >
          Visited Flags
        </button>
      </div>
    </div>
  );
};

export default Country;
