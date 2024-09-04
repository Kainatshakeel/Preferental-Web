import React, { forwardRef } from "react";
import { Layout, Button } from "antd";
import { image } from "../assets/image";
const { Content } = Layout;
const HowItWorks = () => {
  return (
    <Layout className="max-w-full p-6 h-full lg:h-screen sm:h-full  bg-gradient-to-b from-[#2BBDF2] to-[#1988FE] ">
      <Content className="flex justify-center items-center p-10">
        <div className="flex flex-col lg:flex-row  w-full lg:max-w-[90%] space-y-8 lg:space-y-0 lg:space-x-8">
          <div className="lg:w-[60%] space-y-8">
            <div className=" flex justify-center text-center sm:text-center xs:text-center md:text-center lg:text-start lg:w-[40vw] w-full  md:w-[48vw]  flex-col sm:space-y-2">
              <h2
                className="text-3xl font-lato w-60 lg:w-full xs:w-72  m-auto mt-8 font-semibold mb-2 sm:text-4xl"
                style={{ color: "#FFF400" }}
              >
                Get the Preferental App
              </h2>
              <p className="text-xl w-full text-white lg:w-[45vw] 2xl:w-[32vw] xl:w-[36vw] font-lato  font-semibold 2xl:text-2xl">
                Manage tenant screenings on the go with our mobile app,
                available on both Apple and Google Play stores.
              </p>
            </div>

            <div className="flex flex-col  items-center sm:flex-row  sm:items-start  w-auto">
              {" "}
              <div className="flex justify-center sm:block">
                <img
                  src={image.QRcode}
                  alt="QR Code"
                  className="w-full hidden lg:block sm:w-auto h-[120px] sm:h-[100px] lg:w-full lg:h-[150px]"
                />
              </div>
              <div className="bg-white  hidden lg:block sm:ml-5  ml-2 sm:w-[2px] h-[100px] lg:h-[150px]"></div>
              <div className="flex flex-row -mt-1 sm:flex-col md:flex-col gap-5  h-auto w-auto">
                <Button
                  type="link"
                  className="p-1 w-[165px]  sm:w-[210px] h-[70px] lg:w-[250px] md:w-[200px] "
                  href="#"
                >
                  <img
                    src={image.Image1}
                    alt="Google Play"
                    className="w-full h-full object-contain"
                  />
                </Button>
                <Button
                  type="link"
                  // className=" w-[100%] sm:w-[50%] sm:mx-4 lg:w-[45%]"
                  className="p-0  w-[150px] sm:w-[190px] h-[70px] lg:w-[250px] md:w-[200px]"
                  href="#"
                >
                  <img
                    src={image.Image2}
                    alt="Google Play"
                    className="w-full h-full object-contain"
                  />
                </Button>
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:w-[60%] ">
            <div className=" w-[100%] sm:w-[60vw]  lg:mt-6 md:w-[50vw] lg:w-[30vw]">
              <img
                src={image.PhoneMockup}
                alt="Mobile App"
                className="h-auto mt-10 "
              />{" "}
            </div>
          </div>
        </div>
      </Content>
    </Layout>
  );
};

export default HowItWorks;
