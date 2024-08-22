import React from "react";
import { Button, Row, Col } from "antd";
import { image } from "../assets/image";
import { ArrowDownOutlined } from "@ant-design/icons";

const HowItWorks = () => {
  return (
    <div className="bg-white w-auto  h-auto lg:h-[610px] ">
      <Row
        gutter={[16, 16]}
        className="flex-grow justify-start flex-wrap bg-blue-500 items-center   p-6 sm:p-8 lg:p-16 h-auto lg:h-[600px]"
      >
        <Col
          xs={24}
          sm={24}
          lg={12}
          className="flex flex-col  items-center ml-1 lg:items-center text-center lg:text-left"
        >
          <div className="text-white mb-6 max-w-md">
            <h2
              className="text-2xl md:text-3xl font-semibold mb-4"
              style={{ color: "#FFF400" }}
            >
              How It Works
            </h2>
            <p className="text-base md:text-2xl">
              Simple Steps to Secure Tenant Screening for Reliable Property
              Management
            </p>
          </div>

          <div className="bg-transparent flex flex-col sm:justify-center sm:w-[300px] lg:w-[570px] relative">
            <img src={image.Work} className="w-full " alt="Mobile App" />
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
          lg={8}
          className="text-white  flex m-auto flex-col justify lg:items-start mb-24 lg:mt-0"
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
              <div className="flex items-baseline ">
                <div className="flex items-start justify-start w-5 h-5 bg-[#FFF400] rounded-full "></div>
                <h4
                  className="text-xl font-semibold ml-4"
                  style={{ color: "#FFF400" }}
                >
                  Step {step}:
                </h4>
                <h4 className="text-xl font-semibold ml-2">{title}</h4>
              </div>
              <p className="text-lg ml-8 mb-3">{description}</p>
            </div>
          ))}
        </Col>
      </Row>
    </div>
  );
};

export default HowItWorks;
