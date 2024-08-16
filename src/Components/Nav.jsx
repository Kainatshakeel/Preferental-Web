import React, { useRef } from "react";
import { Layout, Button, Image } from "antd";
import { Link } from "react-router-dom";
import { image } from "../assets/image";
import LandingPage from "../pages/LandingPage";

const { Header } = Layout;

const Navbar = () => {
  const LandingPageRef = useRef(null);

  const handleScroll = (section) => {
    if (LandingPageRef.current) {
      LandingPageRef.current.scrollToSection(section);
    }
  };

  return (
    <Header className="bg-transparent ">
      <div className="flex items-center justify-between">
        <div className="logo">
          <Image width={200} src={image.Logo} alt="Logo" />
        </div>
        <div className="hidden md:flex items-center justify-end space-x-14">
          <Link
            onClick={() => handleScroll("work")}
            // to="/work"
            className="text-lg"
          >
            How it works
          </Link>
          <Link
            onClick={() => handleScroll("benefits")}
            //to="/benefits"
            className=" text-lg"
          >
            Benefits
          </Link>
          <Link to="/faqs" className=" text-lg">
            FAQs
          </Link>
          <Link to="/login" className="text-lg">
            Login
          </Link>
          <Button
            className="bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] text-white px-4 py-2 rounded"
            type="primary"
          >
            Start Screening
          </Button>
        </div>
      </div>
    </Header>
  );
};

export default Navbar;
