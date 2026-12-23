import React from "react";
import { assets } from "../../assets/assets";

const Companies = () => {
  return (
    <div className="flex items-center justify-center gap-4 flex-wrap py-20">
      <img src={assets.microsoft_logo} alt="" />
      <img src={assets.adobe_logo} alt="" />
      <img src={assets.accenture_logo} alt="" />
      <img src={assets.walmart_logo} alt="" />
      <img src={assets.microsoft_logo} alt="" />
    </div>
  );
};

export default Companies;
