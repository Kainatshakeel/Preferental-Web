import { IoHome } from "react-icons/io5";
import { FaUser, FaCog, FaSignOutAlt, FaFile, FaMoneyCheck } from "react-icons/fa";
import React from "react";
import { BiBarChart } from "react-icons/bi";

export const sidebarItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: React.createElement(IoHome, { className: "text-[#0653AF] w-4 h-4 " }),
  },
  {
    name: "Report",
    path: "/report",
    icon: React.createElement(BiBarChart, { className: "text-[#0653AF] w-4 h-4" }),
  },
  {
    name: "Billing",
    path: "/billing",
    icon: React.createElement(FaMoneyCheck, { className: "text-[#0653AF] w-4 h-4" }),
  },
  {
    name: "Settings",
    path: "/settings",
    icon: React.createElement(FaCog, { className: "text-[#0653AF] w-4 h-4" }),
  },
  
  {
    type: "heading",
    name: "ACCOUNT PAGES",
    className: "text-[#2D3748]" // Heading color set to black
  },
  {
    name: "Profile",
    path: "/profile",
    icon: React.createElement(FaUser, { className: "text-[#0653AF] w-4 h-4 " }),
  },
 
  {
    name: "Logout",
    path: "/login",
    icon: React.createElement(FaSignOutAlt, { className: "text-[#0653AF] w-4 h-4" }),
  },
];
