import React, { use } from "react";
import PricingCard from "./PricingCard";

const PricingOption = ({ pricingPromise }) => {
  const pricingData = use(pricingPromise);
  return (
    <div>
      <h2 className="md:text-6xl text-2xl my-6">Get out Menbership</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 grid-cols-1">
        {pricingData.map((pricing) => (
          <PricingCard key={pricing.id} pricing={pricing} />
        ))}
      </div>
    </div>
  );
};

export default PricingOption;
