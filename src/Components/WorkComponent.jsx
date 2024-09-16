import React from "react";
import { Layout, Button, Row, Col } from "antd";
import { image } from "../assets/image";
import { ArrowDownOutlined } from "@ant-design/icons";

const { Content } = Layout;

const Works = ({ benefitsRef, showContinueButton = true }) => {
  const scrollToBenefits = () => {
    if (benefitsRef.current) {
      benefitsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Layout className="max-w-full h-full lg:h-screen sm:h-full xs:h-full p-6 bg-[#1988FE] ">
      <Content className="flex justify-center  py-10 h-sm:py-3 h-md:py-14 h-lg:py-32    ">
        <div className="flex flex-col font-lato lg:flex-row w-full  lg:max-w-[90%] space-y-8 lg:space-y-0 lg:space-x-4">
          <div className="lg:w-[60%]  space-y-8">
            <div className="text-white w-[100%] text-center lg:text-start flex-col justify-center sm:ml-9 mb-6 max-w-lg">
              <h2
                className="text-3xl  md:text-3xl  lg:text-4xl xl:text-4xl mt-4  mb-4"
                style={{ color: "#FFF400" }}
              >
                How It Works
              </h2>
              <p className="text-xl sm:text-xl w-[100%] lg:w-[70%] 2xl:w-[85%] md:text-xl lg:text-xl 2xl:text-2xl">
                Simple Steps to Secure Tenant Screening for Reliable Property
                Management
              </p>
            </div>
            <div className="flex flex-col justify-center  h-md:h-[95%] h-sm:h-[75%] h-lg:h-[110%] lg:ml-14 sm:w-[50vw] md:w-[50vw]  lg:w-[36vw]  ">
              <img
                src={image.Work}
                className="lg:h-[80vh] relative h-auto 2xl:h-[89vh] mt-10 xl:h-[80vh]  sm:h-[50vh] md:h-[60vh]  object-contain "
                alt="Mobile App"
              />
              {showContinueButton && (
                <Button
                  className="border-white bg-transparent hidden font-lato  md:block left-14 absolute text-white mt-56 h-md:mt-40 h-sm:mt-44 h-10 w-32"
                  type="default"
                  onClick={scrollToBenefits}
                >
                  Continue
                  <ArrowDownOutlined className="ml-2" />
                </Button>
                // <Button
                //   className="border-white bg-transparent font-lato hidden md:block left-14 absolute text-[white] mt-56 h-md:mt-40 h-sm:mt-44 h-10 w-32"
                //   type="default"
                //   onClick={scrollToBenefits}
                // >
                //   Continue
                //   <ArrowDownOutlined className="ml-2" />
                // </Button>
              )}
            </div>
          </div>

          <div className="flex flex-col text-white  justify-center  h-sm:w-60%]  w-[100%]  lg:[50%] xl:w-[50%] 2xl:w-[50%]">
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
              <div className=" " key={step}>
                <div className="flex items-start w-[100%]  ">
                  <div className="flex justify-start mt-1 ml-2 w-5 h-5 xl:w-5 xl:h-5 bg-[#FFF400] rounded-xl "></div>
                  <div className="flex  ">
                    <h4
                      className="text-xl  xl:text-xl h-sm:text-lg h-md:text-2xl h-lg:text-2xl font-semibold ml-6"
                      style={{ color: "#FFF400" }}
                    >
                      Step {step}:
                    </h4>
                    <h4 className="text-xl w-auto ml-1 sm:ml-0 lg:ml-1 xl:ml-1 2xl:ml-1 h-sm:text-lg h-md:text-2xl h-lg:text-2xl  items-start font-semibold ">
                      {title}
                    </h4>
                  </div>
                </div>
                <p className="text-xl lg:text-xl  h-sm:text-lg h-md:text-2xl h-lg:text-2xl  mr-5 ml-14  lg:mx-14 2xl:w-[26vw] xl:w-[28vw]  mb-3">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Content>
    </Layout>
  );
};

export default Works;
