import React, { Suspense } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import PricingOption from "./pricingOption";
import MarksCharts from "./MarksCharts";
import ResultChart from "./ResultChart";

const pricingPromise = fetch("/pricingData.json").then((res) => res.json());
const marksPromise = axios.get("/marksData.json");
const Module42 = () => {
  return (
    <div className="container mx-auto px-3">
      <Navbar />
      <main>
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl"></span>
          }
        >
          <PricingOption pricingPromise={pricingPromise} />
        </Suspense>

        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl"></span>
          }
        >
          <MarksCharts marksPromise={marksPromise} />
        </Suspense>

        <ResultChart />
      </main>
    </div>
  );
};

export default Module42;
