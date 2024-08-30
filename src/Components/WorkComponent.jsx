import React from "react";
import { Button, Row, Col } from "antd";
import { image } from "../assets/image";
import { ArrowDownOutlined } from "@ant-design/icons";

const HowItWorks = ({ benefitsRef }) => {
  const scrollToBenefits = () => {
    if (benefitsRef.current) {
      benefitsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-screen xl:w-full border-black sm:w-auto h-full lg:h-screen sm:h-full md:h-full bg-blue-500  ">
      <Row
        gutter={[32, 32]}
        className="flex-grow justify-center sm:justify-center items-center p-6 sm:p-4 lg:p-12 h-full lg:h-screen sm:h-auto md:h-full xs:h-full w-full "
      >
        <Col
          xs={24}
          sm={22}
          md={14}
          lg={13}
          xl={12}
          className="flex flex-col lg:items-center text-center lg:text-left"
        >
          <div className="text-white w-[100%] pl-2 flex-1 justify-center m-5 sm:ml-9 mb-6 max-w-lg">
            <h2
              className="text-3xl  md:text-3xl  lg:text-4xl xl:text-4xl mt-4 font-semibold mb-4"
              style={{ color: "#FFF400" }}
            >
              How It Works
            </h2>
            <p className="text-base sm:text-2xl w-full md:text-xl lg:text-2xl">
              Simple Steps to Secure Tenant Screening for Reliable Property
              Management
            </p>
          </div>
          <div className="flex flex-col justify-center ml-3 h-auto w-full sm:w-[55vw] md:w-[50vw]  lg:w-[36vw]  ">
            <img
              src={image.Work}
              className="  h-full lg:h-[60vh] xl:h-[80vh]  mb-10 sm:h-[60vh] md:h-[60vh] items-start"
              alt="Mobile App"
            />
            <Button
              type="default"
              className=" px-2 bg-transparent h-10 w-28 bottom-40 text-white transform -translate-x-2/3 mx-4 absolute lg:w-28 xl:w-32 xl:h-11 hidden lg:block"
              //className="absolute text-white hidden md:block bg-transparent h-10 w-28 bottom-1 transform -translate-x-1/2 mx-4"
              onClick={scrollToBenefits}
            >
              Continue <ArrowDownOutlined className="space-x-2 ml-3 " />
            </Button>
          </div>
        </Col>

        <Col
          xs={24}
          sm={24}
          md={14}
          lg={10}
          xl={10}
          className="text-white flex lg:mb-32 flex-col lg:ml-6  justify-center align-middle ml-4 sm:justify-center lg:items-start lg:mt-4"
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
              <div className="flex items-start  w-[110%]  ">
                {/* <div className="fleunded-full "></div> */}
                <div className="flex justify-start mt-1 w-5 h-5 xl:w-6 xl:h-6 bg-[#FFF400] rounded-xl "></div>
                <div className="flex ml-2 ">
                  <h4
                    className="text-lg  xl:text-2xl font-semibold ml-2"
                    style={{ color: "#FFF400" }}
                  >
                    Step {step}:
                  </h4>
                  <h4 className="text-lg w-auto ml-1 lg:text-2xl items-start font-semibold ">
                    {title}
                  </h4>
                </div>
              </div>
              <p className="text-lg xl:text-xl lg:mx-10 ml-8 p-1 mb-3">
                {description}
              </p>
            </div>
          ))}
        </Col>
      </Row>
    </div>
  );
};

export default HowItWorks;
