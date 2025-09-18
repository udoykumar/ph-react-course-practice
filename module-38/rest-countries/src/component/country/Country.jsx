import React from "react";

const Country = ({ country }) => {
  //   console.log(country.population);
  return (
    <div>
      <img
        width={100}
        src={country.flags.flags.png}
        alt={country.flags.flags.alt}
      />
      <h3>Name: {country.name.common} </h3>
      <p>Population:{country.population.population}</p>
    </div>
  );
};

export default Country;
