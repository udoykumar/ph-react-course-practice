import React, { Suspense } from "react";
import Countries from "./component/countries/Countries";

const countriesPromise = fetch(
  "https://openapi.programming-hero.com/api/all"
).then((res) => res.json());

const App = () => {
  return (
    <div className="appMaxWidth">
      <h1>React world on the go</h1>
      <Suspense fallback={<p>udoy</p>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </div>
  );
};

export default App;
