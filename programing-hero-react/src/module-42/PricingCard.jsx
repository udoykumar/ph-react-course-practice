import { Check } from "lucide-react";
import React from "react";

const PricingCard = ({ pricing }) => {
  const { name, price, description, features } = pricing;
  return (
    <div className="border bg-amber-400 rounded-2xl  p-3 flex flex-col">
      <div>
        <h2 className="text-3xl">{name}</h2>
        <h4 className="text-2xl">{price}</h4>
      </div>
      <div className="bg-amber-500 p-5 rounded-2xl flex-1">
        <p className="text-2xl mb-6">{description}</p>
        {features.map((feature, ind) => (
          <p className="flex gap-3 text-xl items-center mt-2" key={ind}>
            {" "}
            <Check /> {feature}
          </p>
        ))}
      </div>
      <button className="btn btn-neutral mt-7 w-full rounded-2xl text-xl text-white py-6">
        Buy Now
      </button>
    </div>
  );
};

export default PricingCard;
