import React, { forwardref } from "react";
import { Button, Row, Col } from "antd";
import { image } from "../assets/image";
import { ArrowDownOutlined } from "@ant-design/icons";

const HowItWorks = () => {
  return (
    <div className="bg-blue-500 p-6 sm:p-8 lg:p-20 h-auto lg:h-[525px]">
      <Row
        gutter={[16, 16]}
        className="flex justify-center flex-wrap items-center"
      >
        <Col
          xs={24}
          sm={24}
          lg={12}
          className="flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          <div className="text-white mb-6 lg:mb-4">
            <h2
              className="text-2xl md:text-3xl font-bold mb-4"
              style={{ color: "#FFF400" }}
            >
              How It Works
            </h2>
            <p className="text-base md:text-lg">
              Simple Steps to Secure Tenant Screening for Reliable Property
              Management at just R249 per screening
            </p>
          </div>

          <div className="w-full flex flex-row justify-end max-w-sm lg:max-w-md mx-auto">
            {/* <Button
              className="border-black-500 mt-  text-black-500 bg-transparent"
              type="default"
            >
              Continue <ArrowDownOutlined />
            </Button> */}
            <img
              src={image.Work}
              alt="Mobile App"
              className="w-full h-auto object-contain"
            />
          </div>
        </Col>

        <Col
          xs={24}
          sm={24}
          lg={10}
          className="text-white flex flex-col justify-center lg:items-start mb-12 lg:mt-0"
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
                <div className="flex items-start justify-start w-4 h-4 bg-yellow-400 rounded-full "></div>
                <h4
                  className="text-xl font-semibold ml-4"
                  style={{ color: "#FFF400" }}
                >
                  Step {step}:
                </h4>
                <h4 className="text-xl font-semibold ml-2">{title}</h4>
              </div>
              <p className="text-base ml-8 mb-3">{description}</p>
            </div>
          ))}
        </Col>
      </Row>
    </div>
  );
};

export default HowItWorks;
