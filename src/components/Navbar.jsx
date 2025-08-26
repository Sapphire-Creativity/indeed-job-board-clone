import React from "react";
import { FaBell } from "react-icons/fa";
import { BiSolidMessageDetail } from "react-icons/bi";
import { RiBookmarkFill } from "react-icons/ri";
import { SlMenu } from "react-icons/sl";
import logo from "../assets/logo.png";

const Navbar = () => {
  return (
    <header className="bg-white w-full fixed top-0 left-0 right-0 z-50 px-6 md:px-8 py-6 flex items-center justify-between shadow-softer">
      {/*  */}
      <div>
        <img src={logo} alt="logo" className="w-20" />
      </div>

      {/*  */}
      <div className="flex items-center gap-2 justify-center">
        <div className="flex items-center justify-center gap-8 text-xl">
          <FaBell />
          <BiSolidMessageDetail />
          <RiBookmarkFill />
          <SlMenu />
        </div>

        {/*  */}
        <div>
          <p className="text-sm hidden lg:block  ml-4">Employers / Post Job</p>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
