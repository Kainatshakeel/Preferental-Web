import React from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import { sidebarItems } from '../../libs/sidebar/generateMenuItems';
import { IoIosHelpCircle } from 'react-icons/io';

const Sidebar = () => {
  return (
    <div className="flex flex-col h-full bg-[#F6F6F6] fixed rounded-xl 3xl:text-lg overflow-y-auto p-3 "
      style={{ 
        // /* Hide scrollbar for WebKit browsers (Chrome, Safari) */
        // scrollbarWidth: 'none',  /* Firefox */
        // msOverflowStyle: 'none',  /* Internet Explorer 10+ */
        // '::-webkit-scrollbar': { display: 'none' } /* WebKit browsers */
        overflow: 'auto', /* Allow scrolling */
  scrollbarWidth: 'none', /* For Firefox */
  msOverflowStyle: 'none', /* For Internet Explorer and Edge */

  /* Webkit-specific styling */
  '::-webkit-scrollbar': {
    display: 'none',}
      }}
    >
      <div className="flex items-center justify-center border-b  mb-4" style={{ borderImage: 'linear-gradient(to right, transparent, rgba(0, 0, 0, 0.1), transparent) 1' }}>
        <img className="mt-6  w-40" src={logo} alt="Logo" />
      </div>
      <div className="flex flex-col gap-2">
        {sidebarItems.map((item) => (
          item.type === "heading" ? (
            <div className={`text-left text-sm font-normal px-8 ${item.className}`} key={item.name}>
              {item.name}
            </div>
          ) : (
            <div className="nav-item" key={item.name}>
              <NavLink 
                to={item.path} 
                className={({ isActive }) => 
                  `flex items-center gap-2 text-sm font-normal px-6 py-2 rounded-2xl transition-colors duration-300 ${
                    isActive 
                      ? 'bg-white text-black hover:text-black' 
                      : 'text-[#A0AEC0] hover:bg-white hover:text-black'
                  }`
                }
              >
                {item.icon && (
                  <span
                    className={`p-2 rounded-xl ${item.path === window.location.pathname ? 'bg-[#1988FE] text-white' : 'bg-[#FFFFFF] text-[#2BBDF2]'}`}
                  >
                    {React.cloneElement(item.icon, { className: 'w-4 h-4' })}
                  </span>
                )}
                {item.name}
              </NavLink>
            </div>
          )
        ))}
      </div>
     
      <div className="mt-32 bg-[#1988FE] rounded-2xl p-3 flex flex-col items-start justify-start mb-20 mx-1">
        <div className="bg-white  p-2 rounded-xl mb-3">
          <IoIosHelpCircle className="text-[#1988FE] text-2xl" />
        </div>
        <div className="text-white">
          <p className="text-sm font-bold">Need help?</p>
          <p className="text-xs font-normal leading-tight">Please check our docs</p>
          <button className="w-full text-black mt-2 py-2 px-4 bg-white rounded-lg transition-transform transform hover:scale-105">
            DOCUMENTATION
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
