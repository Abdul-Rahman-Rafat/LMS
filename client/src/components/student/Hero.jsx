import React from "react";
import { assets } from "../../assets/assets";
import SearchBar from "../../components/student/SearchBar";
import { useNavigate } from "react-router-dom";
import Companies from "./Companies";
import Numbers from "./Numbers";

const Hero = () => {
  const navigate = useNavigate();
  return (
    <div className="relative flex flex-col items-center justify-center   ">
      <img
        className="w-full max-md:hidden "
        src={assets.heroBanner}
        alt="Hero"
      />
      <div
        className="absolute top-1/3 left-1/4 transform -translate-x-1/2 -translate-y-1/2 space-y-4
      max-md:static max-md:-translate-x-0 max-md:-translate-y-0 max-md:px-10 max-md:flex max-md:flex-col max-md:items-center"
      >
        <h1 className=" text-5xl font-bold text-gray-800 max-md:text-lg">
          Welcome to Our Platform
        </h1>

        <p className=" text-gray-600 text-center text-xl max-md:text-sm">
          Discover a world of knowledge and unlock your potential with our
          comprehensive learning platform.
        </p>
        <button
          className="text-white bg-[#6D5CFB] py-4 px-4 w-56 shadow-md rounded-3xl cursor-pointer transition-all duration-300 ease-in-out hover:bg-[#503ef1]"
          onClick={() => navigate("/course-list")}
        >
          Get Started →
        </button>
      </div>
      <div>
        <Numbers />
      </div>
      {/* <Companies /> */}
      <div className="flex  items-center gap-[720px] py-20">
        <div className="text-4xl">
          All Courses Of <span className="text-[#6D5CFB]">EduCore</span>
        </div>

        <div>
          <SearchBar />
        </div>
      </div>
    </div>
  );
};

export default Hero;
