import React from "react";
import { Button, Row, Col } from "antd";
import { image } from "../assets/image";
import { ArrowDownOutlined } from "@ant-design/icons";

const HowItWorks = () => {
  return (
    <div className="bg-white w-full  h-full lg:h-[610px] ">
      <Row
        gutter={[32, 32]}
        className="flex-grow justify-center sm:justify-center bg-blue-500 items-center p-6 sm:p-4 lg:p-12 h-full w-auto lg:h-[600px]"
      >
        <Col
          xs={22}
          sm={22}
          lg={12}
          className="flex flex-col  h-full items-center ml-3 lg:items-center text-center lg:text-left"
        >
          <div className="text-white mb-6 max-w-md">
            <h2
              className="text-2xl sm:text-5xl md:text-3xl mt-4 font-semibold mb-4"
              style={{ color: "#FFF400" }}
            >
              How It Works
            </h2>
            <p className="text-base sm:text-4xl md:text-xl">
              Simple Steps to Secure Tenant Screening for Reliable Property
              Management
            </p>
          </div>
          <div className="flex flex-col justify-center sm:align-middle sm:mr-7 h-auto lg:w-[600px] relative">
            <img
              src={image.Work}
              className="w-[95%] items-center"
              alt="Mobile App"
            />
            <Button
              type="default"
              className="absolute text-white hidden md:block bg-transparent bottom-32 mx-14 transform -translate-x-1/2 m-4"
            >
              Continue <ArrowDownOutlined />
            </Button>
          </div>
        </Col>

        <Col
          xs={24}
          sm={24}
          lg={10}
          className="text-white flex  mt-4 flex-col justify-center align-middle items-center lg:items-start lg:mt-0"
        >
          {[
            {
              step: 1,
              title: "Sign Up or Log In",
              description:
                "Create an account or log in to start using the Preferental Tenant Screenings.",
            },
            {
              step: 2,
              title: "Choose Screening Option",
              description:
                "Select either Pre-Screening for a quick check or Full-Screening for a comprehensive evaluation.",
            },
            {
              step: 3,
              title: "Submit Tenant Information",
              description:
                "Enter tenant details and upload required documents through our guided process.",
            },
            {
              step: 4,
              title: "Receive Screening Results",
              description:
                "Get a detailed report with credit scores, employment verification, and rental history to make informed decisions.",
            },
          ].map(({ step, title, description }) => (
            <div>
              <div className="flex items-start w-[100%]  ">
                {/* <div className="flex items-start justify-start w-10 h-4 sm:w-6 sm:h-5 bg-[#FFF400] rounded-full "></div> */}
                <div className="flex items-start justify-start  w-6 h-6  bg-[#FFF400] rounded-xl "></div>
                <div className="flex ">
                  <h4
                    className="text-xl text-md xs: w-auto font-semibold ml-2"
                    style={{ color: "#FFF400" }}
                  >
                    Step {step}:
                  </h4>
                  <h4 className="text-lg w-auto lg:text-xl items-start font-semibold ">
                    {title}
                  </h4>
                </div>
              </div>
              <p className="text-lg  w-[93%] mx-8 mb-3">{description}</p>
            </div>
          ))}
        </Col>
      </Row>
    </div>
  );
};

export default HowItWorks;
