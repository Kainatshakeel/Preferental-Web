import React, { useState } from "react";
import { Layout, Button, Drawer } from "antd";
import { Link } from "react-router-dom";
import { MenuOutlined } from "@ant-design/icons";
import { image } from "../assets/image";

const { Header } = Layout;

const Navbar = () => {
  const [visible, setVisible] = useState(false);

  const showDrawer = () => {
    setVisible(true);
  };

  const onClose = () => {
    setVisible(false);
  };

  return (
    <Header className="bg-white sm:bg-transparent items-start h-20 mx-4  rounded-md mb-5 md:static sticky top-3 p-2 z-10">
      <div className="flex items-center mx-1 mt-2 justify-between">
        <div className="text-center ">
          <img width={"60%"} className="h-[80%] " src={image.Logo} alt="Logo" />
        </div>
        <div className="md:hidden ">
          <MenuOutlined className="" onClick={showDrawer} />
        </div>
        <div className="hidden md:flex  items-start text-md font-semibold  space-x-20">
          <Link to="/how-it-works">How it works</Link>
          <Link to="/benefits">Benefits</Link>
          <Link>FAQs</Link>
          <Link to="/login">Login</Link>
          <Button
            className="bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] text-lg  text-white px-4 py-2 h-12 rounded-md"
            type="primary"
          >
            Start Screening
          </Button>
        </div>
      </div>
      <Drawer
        placement="left"
        onClose={onClose}
        visible={visible}
        width="100%"
        bodyStyle={{ padding: 0 }}
        className="bg-[#60a5fa]"
      >
        <div className="w-auto text-white bg-gradient-to-b from-blue-400 to-blue-600 h-full flex flex-col justify-center items-center space-y-6">
          <Link
            onClick={() => {
              workRef.current?.scrollIntoView({ behavior: "smooth" });
              onClose();
            }}
            className="text-2xl"
          >
            How it works
          </Link>
          <Link
            onClick={() => {
              benefitsRef.current?.scrollIntoView({ behavior: "smooth" });
              onClose();
            }}
            className="text-2xl"
          >
            Benefits
          </Link>
          <Link onClick={onClose} className="text-2xl">
            FAQs
          </Link>
          <Link to="/login" onClick={onClose} className="text-2xl">
            Login
          </Link>
        </div>
      </Drawer>
    </Header>
  );
};

export default Navbar;
