import React, { Suspense } from "react";
import Navbar from "./module-42/Navbar";
import PricingOption from "./module-42/pricingOption";

const pricingPromise = fetch("/pricingData.json").then((res) => res.json());
const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl"></span>
          }
        >
          <PricingOption pricingPromise={pricingPromise} />
        </Suspense>
      </main>
    </>
  );
};

export default App;
