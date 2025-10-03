import React, { use } from "react";
import PricingCard from "./PricingCard";

const PricingOption = ({ pricingPromise }) => {
  const pricingData = use(pricingPromise);
  return (
    <div>
      <div>
        {pricingData.map((pricingCard) => (
          <PricingCard pricingCard={pricingCard} />
        ))}
      </div>
    </div>
  );
};

export default PricingOption;
