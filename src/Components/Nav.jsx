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
    <Header className="bg-white sm:bg-transparent items-center h-16 sm:mt-6 z-50">
      <div className="flex items-center justify-between">
        <div className="logo">
          <img width={"70%"} className="h-[80%] " src={image.Logo} alt="Logo" />
        </div>
        <div className="md:hidden">
          <MenuOutlined className="text-2xl" onClick={showDrawer} />
        </div>
        <div className="hidden md:flex items-center text-lg font-semibold  space-x-20">
          <Link
            onClick={() =>
              workRef.current?.scrollIntoView({ behavior: "smooth" })
            }
          >
            How it works
          </Link>
          <Link
            onClick={() =>
              benefitsRef.current?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Benefits
          </Link>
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
