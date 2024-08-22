import React, { forwardRef } from "react";
import { Row, Col, Button } from "antd";
import { image } from "../assets/image";

const HowItWorks = forwardRef((props, ref) => (
  <div
    ref={ref}
    className="bg-gradient-to-b from-[#2BBDF2] to-[#1F99FA] h-auto sm:p-8 m-auto lg:p-20 lg:h-[658px]"
  >
    <Row
      gutter={[16, 16]}
      className="flex justify-center flex-wrap items-center"
    >
      <Col
        xs={18}
        sm={18}
        lg={11}
        className="m-auto flex flex-col items-center text-center lg:items-start lg:text-left lg:mt-0"
      >
        <div className="text-white mt-3 px-4 sm:px-">
          <h2
            className="text-3xl font-bold mb-2 sm:text-4xl"
            style={{ color: "#FFF400" }}
          >
            Get the Preferental App
          </h2>
          <p className="text-base sm:text-lg sm:p-3">
            Manage tenant screenings on the go with our mobile app, available on
            both Apple and Google Play stores.
          </p>
        </div>
        <div className="flex flex-col items-center sm:flex-row sm:items-start mt-5 w-full">
          <div className="flex justify-center sm:block">
            <img
              src={image.QRcode}
              alt="QR Code"
              className="w-[120px] hidden md:block sm:w-[100px] h-[120px] sm:h-[100px] lg:w-[200px] lg:h-[200px]"
            />
          </div>
          <div className="bg-white hidden sm:block sm:ml-5 sm:w-[2px] h-[100px] lg:h-[200px]">
            {" "}
          </div>
          <div className="flex flex-col w-full sm:ml-5 sm:mt-0 sm:flex items-center">
            <Button
              type="link"
              className="p-0 w-[200px] sm:w-[180px] h-[60px] lg:w-[220px] mb-5"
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
              className="p-0 w-[200px] sm:w-[180px] h-[60px] lg:w-[220px]"
              href="#"
            >
              <img
                src={image.Image2}
                alt="App Store"
                className="w-full h-full object-contain"
              />
            </Button>
          </div>

          {/* <div
            className="flex flex-col w-[100%] sm:flex sm:ml-5 sm:mt-0  "
            style={{ border: "5px solid red" }}
          >
            <Button
              type="link"
              className="p-0 w-[200px] ml-10 bg-white  sm:flex h-[60px] lg:w-[10%]  sm:m-auto"
              href="#"
            >
              <img
                src={image.Image1}
                alt="Google Play"
                className="w-full h-full bg-red object-contain"
              />
            </Button>
            <Button
              type="link"
              className="p-0 w-[200px] bg-white sm:flex sm:w-[10px] h-[60px] lg:w-[10%] mt-5 sm:mt-10 m-auto sm:m-0"
              href="#"
            >
              <img
                src={image.Image2}
                alt="App Store"
                className="w-[90%] h-full bg-red object-contain"
              />
            </Button>
          </div> */}

          {/* <div className="flex flex-col sm:flex-col  sm:ml-5  sm:mt-0 w-full sm:w-auto">
            <Button
              type="link"
              className="p-0 w-[180px] sm:w-[120px] h-[60px] lg:w-[220px] m-auto sm:m-0"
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
              className="p-0 w-[200px] sm:w-[120px] h-[60px] lg:w-[220px] mt-5 sm:mt-10 m-auto sm:m-0"
              href="#"
            >
              <img
                src={image.Image2}
                alt="App Store"
                className="w-full h-full object-contain"
              />
            </Button>
          </div> */}
        </div>
      </Col>

      <Col xs={24} sm={24} lg={10} className="mt-12 flex justify-center">
        <div className="w-[250px] sm:w-[300px] lg:w-[400px]">
          <img
            src={image.PhoneMockup}
            alt="Mobile App"
            className="w-full h-auto"
          />
        </div>
      </Col>
    </Row>
  </div>
));

export default HowItWorks;
