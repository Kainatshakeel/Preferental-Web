import React from "react";
import { Layout, Button } from "antd";
import { ArrowDownOutlined, RightCircleOutlined } from "@ant-design/icons";
import { image } from "../assets/image";

const { Content } = Layout;

const Benefits = ({ section4Ref, showContinueButton = true }) => {
  const scrollToSection4 = () => {
    if (section4Ref.current) {
      section4Ref.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Layout className="p-6 sm:p-2  h-full lg:h-screen sm:h-full  w-full  bg-gradient-to-b from-[#FFFFFF] to-[#E2E8F0]">
      <Content className="flex justify-center items-center lg:px-14">
        <div className="flex flex-col font-lato lg:flex-row items-center w-full lg:max-w-[90%] space-y-8 lg:space-y-0 lg:space-x-5">
          <div className="lg:w-[60%] space-y-6 p-0 sm:p-5 lg:p-0 xl:p-0 2xl:p-0">
            <h1 className="text-[#1988FE]  lg:text-start  text-center sm:text-center xs:text-center font-semibold text-4xl sm:text-4xl md:text-3xl xs:text-4xl lg:text-4xl">
              Features & Benefits
            </h1>
            <div className="space-y-6 w-80 sm:w-60 text-start items-center">
              <div className=" w-full md:w-72 lg:w-96  ">
                <h2 className="text-xl text-gray-700 font-semibold">
                  1. Dashboard Access
                </h2>
                <p className="text-xl lg:ml-9 ml-1 text-gray-600">
                  Centralized hub for initiating and managing tenant screenings.
                </p>
              </div>
              <div className="w-full md:w-72 sm:w-48 lg:w-96">
                <h2 className="text-xl text-gray-700 font-semibold">
                  2. Start Screening
                </h2>
                <p className="text-xl lg:ml-9 ml-1 text-gray-600">
                  Comprehensive background, financial stability, and rental
                  history check.
                </p>
              </div>
              <div className=" w-full md:w-72 lg:w-96">
                <h2 className="text-xl text-gray-700 font-semibold">
                  3. Secure Payment Gateway
                </h2>
                <p className="text-xl lg:ml-9 ml-1 text-gray-600">
                  Easy and secure fee collection for screening services.
                </p>
              </div>
            </div>
            <div>
              {showContinueButton && (
                <Button
                  className="border-[#1198FE] bg-transparent hidden  md:block left-14 absolute text-[#1198FE] 2xl:mt-10 xl:mt-10 h-10 w-32"
                  type="default"
                  onClick={scrollToSection4}
                >
                  Continue
                  <ArrowDownOutlined className="ml-2" />
                </Button>
              )}
            </div>
          </div>

          <div className="flex flex-col-reverse h-full lg:flex-col items-center justify-center w-full sm:w-full lg:w-[50%] 2xl:w-[50%] xl:w-[50%]">
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
              <Button
                type="primary"
                className="bg-gradient-to-r mt-5 from-[#2BBDF2] to-[#1988FE] text-white text-lg px-4 py-2 rounded-lg w-[80vw] sm:w-[80vw] lg:w-full xl:w-full 2xl:w-full md:w-full  lg:h-14 h-16"
                size="large"
              >
                Start Screening Now
                <RightCircleOutlined
                  style={{ color: "#FFF400", fontSize: "12px" }}
                />
              </Button>
            </div>{" "}
            <div className="mt-7 w-full flex justify-center">
              <img
                src={image.Screen}
                alt="App Dashboard"
                className="max-w-full h-[100%] lg:w-[90%] xl:w-[100%] object-contain"
              />
            </div>
          </div>
        </div>
      </Content>
    </Layout>
  );
};

export default Benefits;
