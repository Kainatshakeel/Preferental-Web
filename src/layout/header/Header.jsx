import React, { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { RiUserFill } from "react-icons/ri";
import { IoIosSettings } from "react-icons/io";
import { FiMenu } from "react-icons/fi";
import { Input } from 'antd';
import { FaBell } from "react-icons/fa6";
import Sidebar from "../sidebar/Sidebar";
import { useLocation, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const onNavClick = () => navigate('/login');
  const onSetClick = () => navigate('/settings');
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const pageTitleMap = {
    "/": "Dashboard",
    "/talents": "Talents",
    "/reports": "Reports",
    "/billing": "Billing",
    "/profile": "Profile",
    "/settings": "Settings",
    "/reportsCompany": 'Reports',
    "/profileCompany": "Profile"
  };

  const currentPath = location.pathname;
  const pageName = pageTitleMap[currentPath] || "Generate Links";

  return (
     <header className="flex justify-between items-center h-16 bg-[#F6F6F6] sticky top-0 z-50 px-4 md:px-8 w-full">
      <div className="text-sm text-gray-400">
        {currentPath === "/payments" && (
          <>
            <span>Agent </span>
            <span className="text-black">/Generate Links </span>
          </>
        )}
        {currentPath === "/settings" && <span className="text-white">Settings</span>}
        {currentPath === "/billing" && (
          <>
            <span>Agent</span>
            <span className="text-white">/ Billing</span>
          </>
        )}
        {!["/profile", "/settings", "/billing"].includes(currentPath) && (
          <>
            <span>Agent </span>
            <span className="text-black">/ {pageName}</span>
            <p className="font-bold text-black">
              Screenings Link
            </p>
          </>
        )}
      </div>

      {/* Menu Icon for small screens */}
      <div className="md:hidden ">
        <FiMenu size={30} className="text-gray-500" onClick={toggleSidebar} />
      </div>

      {/* Search, User, Settings, and Notification Icons for larger screens */}
      <div className="hidden md:flex items-center space-x-4">
        <div className="relative">
          <Input
            placeholder="Type here.."
            prefix={<IoSearchOutline className="text-lg font-black ml-2" />}
            className="border-[#E2E8F0] text-black rounded-2xl pl-2 pr-8 py-3 placeholder-gray-400 font-semibold"
          />
        </div>
        <div className="flex items-center space-x-2 cursor-pointer" onClick={onNavClick}>
          <RiUserFill className="text-gray-500 " />
          <span className="text-gray-500 font-semibold">Sign Out</span>
        </div>

        <div className="flex items-center gap-1">
        <IoIosSettings className="text-gray-500 cursor-pointer" onClick={onSetClick} />
        <FaBell className="text-gray-500 cursor-pointer fill-[#718096]" />
      </div>
      </div>
      {/* Sidebar for small screens */}
      <div
        className={`fixed top-0 left-0 w-56 h-full bg-white shadow-lg z-50 transform transition-transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:hidden`}
      >
        <Sidebar />
      </div>

      {/* Overlay for closing the sidebar when clicked outside */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-40 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}
    </header>
  );
};

export default Header;
