import React, { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { RiUserFill } from "react-icons/ri";
import { IoIosSettings } from "react-icons/io";
import { FiMenu } from "react-icons/fi";
import { Modal, Input, Button, Popover } from 'antd';
import { GoBell } from "react-icons/go";

import { useLocation, useNavigate } from "react-router-dom";
import SidebarComponent from "../sidebar/Sidebar";
import { FaBell } from "react-icons/fa6";

const Header = () => {
  const navigate = useNavigate();
  const onNavClick = () => navigate('/login');
  const onSetClick = () => navigate('/settings');
  const location = useLocation();
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const showModal = () => setIsModalOpen(true);
//   const handleCancel = () => setIsModalOpen(false);

  
//   const content = (
//     <div className="w-[330px] bg-white rounded-lg shadow-lg">
//       {[1, 2, 3, 4].map((item, index) => (
//         <div key={index} className="flex items-center border-b border-gray-200 p-2">
//           <img src={images[index]} alt="Profile" className="w-12 h-12 rounded-full mr-4" />
//           <div className="flex-1">
//             <strong className="block text-gray-900">Heidi Turner</strong>
//             <p className="text-sm text-gray-500">Hey, can you check the latest documents</p>
//           </div>
//           <div className="text-sm text-gray-500">1 day</div>
//         </div>
//       ))}
//       <div className="text-center bg-blue-600 text-white py-3 font-semibold rounded-b-lg">
//         LOAD MORE
//       </div>
//     </div>
//   );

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
  const pageName = pageTitleMap[currentPath] || "Genarate Links";

  return (
    <header className="flex justify-between items-center h-16 bg-[#F6F6F6] sticky top-0 z-50 px-4 md:px-8">
      <div className="text-sm text-gray-400">
        {currentPath === "/profile" && (
          <>
            <span>Pages </span>
            <span className="text-white">/ Profile</span>
            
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

      <div className="md:hidden">
        <FiMenu size={30} className="text-gray-500" 
        // onClick={showModal}
         />
      </div>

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

        <IoIosSettings className="text-gray-500 cursor-pointer" onClick={onSetClick} />

        {/* <Popover content={content}  */}
        {/* trigger="click" placement="bottomRight"> */}
          <FaBell 
 className="text-gray-500 cursor-pointer fill-[#718096]" />
        {/* </Popover> */}
      </div>

      {/* <Modal
        visible={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        className="m-0 p-0 h-full"
        style={{ top: 0, left: 0 }}
        bodyStyle={{ padding: 0 }}
      >
        <SidebarComponent />
      </Modal> */}
    </header>
  );
};

export default Header;
