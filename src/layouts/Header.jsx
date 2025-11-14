import logo from "../assets/imgs/logo.png";
import admin from "../assets/imgs/admin.png";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const handleSelectChange = (e) => {
    const value = e.target.value;
    if (value !== "#") {
      window.location.href = value;
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  // Helper to check active link
  const isActive = (path) => location.pathname === path;

  const activeLink = "bg-[#EFF6FF] text-[#00549F] font-abeezee py-2";
  const isActiveSelect = location.pathname === "/header";

  return (
    <div>
      {/* 🌐 Web Navigation */}
      <div className="bg-white w-full lg:h-[65px] h-auto shadow-lg rounded-t-lg hidden lg:block px-10 border-b-2 border-gray-200">
        <div className="flex items-center justify-between h-auto lg:h-[65px] px-6 text-[#13294B] font-normal text-[16px] leading-[16px] font-abeezee">
          {/* Left Section */}
          <div className="flex items-center space-x-6">
            <Link to="/home">
              <img
                src={logo}
                alt="Logo"
                className="w-[150px] lg:w-[208px] h-[45px] lg:h-[62px] object-contain"
              />
            </Link>
            {/* <select
              className={`border border-[#E5E7EB] p-1 text-[#00549F] rounded text-center font-abeezee text-[16px] outline-none transition ${
                isActiveSelect ? "bg-[#EFF6FF] font-abeezee" : ""
              }`}
              onChange={handleSelectChange}
              defaultValue="#"
            >
              <option value="#" disabled>
                Tracking Portal
              </option>
              <option value="/header">Header</option>
            </select>

            <Link
              to="/amendmentsHistory"
              className={`hover:text-black px-2 py-1 rounded ${
                isActive("/amendmentsHistory") ? activeLink : ""
              }`}
            >
              Lease Portal
            </Link>
            <Link
              to="/genreatAbstract"
              className={`hover:text-black px-2 py-1 rounded ${
                isActive("/genreatAbstract") ? activeLink : ""
              }`}
            >
              Generate Abstract
            </Link> */}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            <a href="/">
              <img
                src={admin}
                alt="Admin"
                className="w-[40px] lg:w-[32px] h-[40px] lg:h-[32px] object-cover rounded-full"
              />
            </a>
            <span>Welcome, Jane Doe</span>
            <Link to="/login">
              <i className="fa-solid fa-right-from-bracket text-[#4B5563] cursor-pointer hover:text-[#4B5563]" />
            </Link>
          </div>
        </div>
      </div>

      {/* 📱 Mobile Navigation */}
      <div className="bg-white w-full shadow-lg rounded-t-lg block lg:hidden px-2 sm:px-10 lg:px-20">
        <div className="mx-auto flex items-center justify-between px-6 py-4 text-[#13294B] text-[16px] leading-[19.18px] font-normal font-abeezee">
          <div className="flex items-center justify-between w-full">
            <a href="/home">
              <img
                src={logo}
                alt="Logo"
                className="w-[150px] lg:w-[208px] h-[45px] lg:h-[62px] object-contain"
              />
            </a>
            <button
              onClick={toggleMobileMenu}
              className="text-[#13294B] text-2xl focus:outline-none"
            >
              <i className="fa-solid fa-bars" />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="flex flex-col items-center bg-white w-full py-4 shadow-md">
            <Link
              to="/header"
              className={`py-2 text-[#13294B] border-b w-full text-center ${
                isActive("/header") ? activeLink : ""
              }`}
            >
              Header
            </Link>
            <Link
              to="/amendmentsHistory"
              className={`py-2 text-[#13294B] border-b w-full text-center ${
                isActive("/amendmentsHistory") ? activeLink : ""
              }`}
            >
              Lease Portal
            </Link>
            <Link
              to="/genreatAbstract"
              className={`py-2 text-[#13294B] border-b w-full text-center ${
                isActive("/genreatAbstract") ? activeLink : ""
              }`}
            >
              Generate Abstract
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
