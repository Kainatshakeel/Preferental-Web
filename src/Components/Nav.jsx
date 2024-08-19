import React, { useRef } from "react";
import { Layout, Button, Image } from "antd";
import { Link } from "react-router-dom";
import { image } from "../assets/image";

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
          <Image width={280} src={image.Logo} alt="Logo" />
        </div>
        <div className="hidden md:flex items-center text-lg font-semibold  justify-end space-x-16">
          <Link
            onClick={() => handleScroll("work")}
            // to="/work"
            //className="text-lg"
          >
            How it works
          </Link>
          <Link
            onClick={() => handleScroll("benefits")}
            //to="/benefits"
            //className=" text-lg"
          >
            Benefits
          </Link>
          <Link
          //to="/faqs"
          // className=" text-lg"
          >
            FAQs
          </Link>
          <Link
            to="/login"
            //className="text-lg"
          >
            Login
          </Link>
          <Button
            className="bg-gradient-to-r text-lg from-[#2BBDF2] to-[#1988FE] text-white px-4 py-6 rounded-md"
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
