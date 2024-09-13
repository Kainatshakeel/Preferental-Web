import { IoBuild, IoHome } from "react-icons/io5";
import { FaCog, FaSignOutAlt, FaFile, FaMoneyCheck } from "react-icons/fa";
import { FaUser } from "react-icons/fa6";
import React from "react";
import { BiBarChart } from "react-icons/bi";
import { IoIosRocket } from "react-icons/io";

export const sidebarItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: React.createElement(IoHome, { className: "text-[#2BBDF2] w-4 h-4 " }),
  },
  {
    name: "Report",
    path: "/report",
    icon: React.createElement(BiBarChart, { className: "text-[#2BBDF2] w-4 h-4" }),
  },
  {
    name: "Payments",
    path: "/payment",
    icon: React.createElement(FaMoneyCheck, { className: "text-[#2BBDF2] w-4 h-4" }),
  },
  {
    name: "Settings",
    path: "/settings",
    icon: React.createElement(IoBuild , { className: "text-[#2BBDF2] w-4 h-4" }),
  },
  
  {
    type: "heading",
    name: "ACCOUNT PAGES",
    className: "text-[#2D3748]" // Heading color set to black
  },
  {
    name: "Profile",
    path: "/profile",
    icon: React.createElement(FaUser , { className: "text-[#2BBDF2] w-4 h-4 " }),
  },
  {
    name: "Screenings",
    path: "/screening",
    icon: React.createElement(FaFile , { className: "text-[#2BBDF2] w-4 h-4 " }),
  },
  {
    name: "Generate Link",
    path: "/generate",
    icon: React.createElement(IoIosRocket , { className: "text-[#2BBDF2] w-4 h-4" }),
  },
];
