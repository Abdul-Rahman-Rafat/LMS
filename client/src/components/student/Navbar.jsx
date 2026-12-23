import React, { useContext } from "react";
import { assets } from "../../assets/assets.js";
import { Link, useNavigate } from "react-router-dom";
import { useClerk, UserButton, useUser } from "@clerk/react";
import { AppContext } from "../../context/AppContext.jsx";

const Navbar = () => {
  // const isCourseListPage = location.pathname.includes("/course-list");
  const navigate = useNavigate();
  const { openSignUp, openSignIn } = useClerk();
  const { user } = useUser();
  const { isEducator } = useContext(AppContext);

  return (
    <div
      className={` 
    flex justify-between items-center   bg-[#E8E3FC]   sm:px-10 md:px-14  max-md:px-5 
    `}
    >
      <Link to="/">
        <img
          src={assets.logoEduCore}
          alt="Logo"
          className="w-28 lg:w-32 cursor-pointer"
        />
      </Link>
      {/* <nav className="flex gap-5">
        <Link to="/">Home </Link>
        <Link to="/course-list">Courses </Link>
        <Link to="">My Enrolled Courses </Link>
        <Link to="">Contact </Link>
        <Link to="">About Us </Link>
      </nav> */}

      <div className="hidden md:flex items-center gap-5 text-gray-500">
        <div className="flex items-center gap-5">
          {user && (
            <>
              <button
                onClick={() =>
                  navigate(isEducator ? "/educator" : "/educator/educator")
                }
              >
                {" "}
                {isEducator ? "Educator Dashboard" : "Become an Instructor"}
              </button>{" "}
              | <Link to="my-enrollments">My Enrollments</Link>
            </>
          )}
        </div>

        {user ? (
          <UserButton />
        ) : (
          <div className="flex gap-5">
            <button
              onClick={() => {
                openSignIn();
              }}
              className="bg-white text-[#6D5CFB] py-2 px-4 w-24 shadow-md rounded-3xl cursor-pointer transition-all duration-300 ease-in-out hover:bg-sky-50"
            >
              Sign in
            </button>
            <button
              onClick={() => {
                openSignUp();
              }}
              className="bg-[#6D5CFB] text-white py-2 px-4 w-24 shadow-md rounded-3xl cursor-pointer transition-all duration-300 ease-in-out hover:bg-[#5f4ef8] "
            >
              Sign up
            </button>
          </div>
        )}
      </div>
      <div className="md:hidden flex items-center gap-2 sm:gap-5 text-gray-500">
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-5">
            {user && (
              <>
                <button
                  onClick={() =>
                    navigate(isEducator ? "/educator" : "/educator/educator")
                  }
                >
                  {" "}
                  {isEducator ? "Educator Dashboard" : "Become an Instructor"}
                </button>{" "}
                | <Link to="my-enrollments">My Enrollments</Link>
              </>
            )}
          </div>
          {user ? (
            <UserButton />
          ) : (
            <button
              className="cursor-pointer"
              onClick={() => {
                openSignUp();
              }}
            >
              {" "}
              <img src={assets.user_icon} alt="User" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
