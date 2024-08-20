import React, { forwardRef } from "react";
import { Row, Col, Button } from "antd";
import { image } from "../assets/image";

const HowItWorks = forwardRef((props, ref) => (
  <div
    ref={ref}
    className="bg-gradient-to-b from-[#2BBDF2] to-[#1F99FA] h-auto sm:p-8  m-auto lg:p-20 lg:h-[658px]"
  >
    <Row
      gutter={[16, 16]}
      className="flex justify-center  flex-wrap  items-center"
    >
      <Col
        xs={24}
        sm={26}
        lg={11}
        className="m-auto flex flex-col items-start lg:mt-0"
      >
        <div className="text-white text-center lg:text-left">
          <h2 className="text-4xl font-bold mb-4" style={{ color: "#FFF400" }}>
            Get the Preferental App
          </h2>
          <p className="text-lg">
            Manage tenant screenings on the go with our mobile app, available on
            both Apple and Google Play stores.
          </p>
        </div>
        <div className="flex flex-row mt-5  w-[600px]">
          <div className="">
            {" "}
            <img
              src={image.QRcode}
              alt="Mobile App"
              className="w-[200px] sm:w-[100px] h-[200px] lg:w-[200px]"
            />
          </div>
          <div className="bg-white  ml-5 w-[2px]"> </div>
          <div className="ml-5 w-[250px]">
            <Button
              type="link"
              className="p-0 w-[200px] sm:w-[120px]  h-[80px] lg:w-[220px]"
              href="#"
            >
              <img
                src={image.Image1}
                alt="Mobile App"
                className="w-full h-full object-contain"
              />
            </Button>
            <Button
              type="link"
              className="p-0 w-[200px] mt-10 sm:w-[120px] h-[80px] lg:w-[220px]"
              href="#"
            >
              <img
                src={image.Image2}
                alt="Mobile App"
                className="w-full h-full object-contain"
              />
            </Button>
          </div>
          {/* <div className=" ml-5  w-[250px]">
            <img
              src={image.Image1}
              alt="Mobile App"
              className="w-[200px] sm:w-[150px] h-[80px] lg:w-[220px]"
            />
            <img
              src={image.Image2}
              alt="Mobile App"
              className="w-[200px] mt-10 sm:w-[150px] h-[80px] lg:w-[220px]"
            />
          </div> */}
        </div>
      </Col>

      <Col xs={24} sm={24} lg={10} className="mt-12 ">
        {" "}
        <div className=" w-[400px] ">
          <img
            src={image.PhoneMockup}
            alt="Mobile App"
            className="w-[700px] sm:w-[500px] h-[500px] lg:w-[400px]"
          />
        </div>
      </Col>
    </Row>
  </div>
));

export default HowItWorks;
