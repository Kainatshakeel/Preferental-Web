import React from "react";
import { Row, Col, Button } from "antd";

const HowItWorks = () => {
  return (
    <div className="bg-blue-500 p-6 sm:p-8 lg:p-20 h-auto lg:h-[525px]">
      <Row gutter={[16, 16]} className="flex flex-wrap items-center">
        {/* Text Section */}
        {/*<Col xs={24} sm={24} lg={11} className="mb-10 lg:mb-0">
               <div className="text-white text-center lg:text-left">
                <h2
                  className="text-3xl font-bold mb-4"
                  style={{ color: "#FFF400" }}
                >
                  How It Works
                </h2>
                <p className="text-lg">
                  Simple Steps to Secure Tenant Screening for Reliable Property
                  Management
                </p>
              </div>
            </Col> */}

        <Col xs={24} sm={24} lg={12} className="  mt-10 lg:mt-0">
          <div className="text-white text-center lg:text-left">
            <h2
              className="text-3xl font-bold mb-4"
              style={{ color: "#FFF400" }}
            >
              How It Works
            </h2>
            <p className="text-lg">
              Simple Steps to Secure Tenant Screening for Reliable Property
              Management
            </p>
          </div>
          <div>
            <img
              src="src/assets/images/phone mockup (2) 1.png"
              alt="Mobile App"
              className="  sm:w-[500px] h-[400px] lg:w-[500px]"
            />
          </div>
        </Col>
        {/* {/* 
            {/* Steps Section */}
        <Col
          xs={24}
          sm={24}
          lg={12}
          className="flex flex-col justify-start  text-white  items-start"
        >
          <div className="flex items-baseline ">
            <div className="flex items-start justify-start w-4 h-4 bg-yellow-400 rounded-full "></div>
            <h4
              className="text-xl font-semibold ml-4"
              style={{ color: "#FFF400" }}
            >
              Step 1:
            </h4>
            <h4 className="text-xl font-semibold ml-2">Sign Up or Log In</h4>
          </div>
          <p className="text-base ml-8 mb-3">
            Create an account or log in to start using the Preferental Tenant
            Screenings.
          </p>

          <div className="flex items-baseline ">
            <div className="flex items-start justify-start w-4 h-4 bg-yellow-400 rounded-full "></div>
            <h4
              className="text-xl font-semibold ml-4"
              style={{ color: "#FFF400" }}
            >
              Step 2:
            </h4>
            <h4 className="text-xl font-semibold ml-2">
              Choose Screening Option
            </h4>
          </div>
          <p className="text-base ml-8 mb-3">
            Select either Pre-Screening for a quick check or Full-Screening for
            a comprehensive evaluation.
          </p>
          <div className="flex items-baseline ">
            <div className="flex items-start justify-start w-4 h-4 bg-yellow-400 rounded-full "></div>

            <h4
              className="text-xl font-semibold ml-4"
              style={{ color: "#FFF400" }}
            >
              Step 3:
            </h4>
            <h4 className="text-xl font-semibold ml-2">
              Submit Tenant Information
            </h4>
          </div>
          <p className="text-base ml-8 mb-3">
            Enter tenant details and upload required documents through our
            guided process.
          </p>

          <div className="flex items-baseline">
            <div className="flex items-start justify-start w-4 h-4 bg-yellow-400 rounded-full "></div>

            <h4
              className="text-xl font-semibold ml-4"
              style={{ color: "#FFF400" }}
            >
              Step 4:
            </h4>
            <h4 className="text-xl font-semibold ml-2 ">
              Receive Screening Results
            </h4>
          </div>
          <p className="text-base ml-8 mb-24">
            Get a detailed report with credit scores, employment verification,
            and rental history to make informed decisions.
          </p>
        </Col>

        {/* Phone Image */}
        {/* <Col
              xs={24}
              sm={24}
              lg={24}
              className="flex justify-center mt-10 lg:mt-0"
            >
              <div className="relative">
                <img
                  src="src/assets/images/phone mockup (2) 1.png"
                  alt="Mobile App"
                  className="w-[300px] sm:w-[400px] lg:w-[500px]"
                />
              </div>
            </Col> */}
      </Row>
    </div>
  );
};

export default HowItWorks;
