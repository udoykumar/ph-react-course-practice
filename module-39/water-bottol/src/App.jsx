import React, { Suspense } from "react";
import Bottoles from "./component/bottol/Bottoles";

const bottlesPromise = fetch("../public/bottol.json").then((res) => res.json());

const App = () => {
  return (
    <div className="bottol-container">
      <Suspense fallback={<h1>bottol loading</h1>}>
        <Bottoles bottlesPromise={bottlesPromise} />
      </Suspense>
    </div>
  );
};

export default App;
