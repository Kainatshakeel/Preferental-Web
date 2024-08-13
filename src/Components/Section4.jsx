import React from "react";
import { Row, Col, Button } from "antd";

const HowItWorks = () => {
  return (
    <div className="bg-blue-400 h-auto sm:p-8  m-auto lg:p-20 lg:h-[658px]">
      <Row
        gutter={[16, 16]}
        className="flex justify-center  flex-wrap  items-center"
      >
        <Col
          xs={24}
          sm={24}
          lg={10}
          className="m-auto flex flex-col items-start lg:mt-0"
        >
          <div className="text-white text-center lg:text-left">
            <h2
              className="text-3xl font-bold mb-4"
              style={{ color: "#FFF400" }}
            >
              Get the Preferental App
            </h2>
            <p className="text-lg">
              Manage tenant screenings on the go with our mobile app, available
              on both Apple and Google Play stores.
            </p>
          </div>
          <div className="flex flex-row mt-5  w-[600px]">
            <div className="">
              {" "}
              <img
                src="src/assets/images/Group 123.png"
                alt="Mobile App"
                className="w-[200px] sm:w-[150px] h-[200px] lg:w-[200px]"
              />
            </div>
            <div className="bg-white  ml-5 w-[2px]"> </div>
            <div className=" ml-5  w-[250px]">
              <img
                src="src/assets/images/image 1.png"
                alt="Mobile App"
                className="w-[200px] sm:w-[150px] h-[80px] lg:w-[220px]"
              />
              <img
                src="src/assets/images/image 2.png"
                alt="Mobile App"
                className="w-[200px] mt-10 sm:w-[150px] h-[80px] lg:w-[220px]"
              />
            </div>
          </div>
        </Col>

        <Col xs={24} sm={24} lg={10} className="mt-12 ">
          {" "}
          <div className=" w-[400px] ">
            <img
              src="src/assets/images/Easy to use flat phone mockup 1.png"
              alt="Mobile App"
              className="w-[700px] sm:w-[500px] h-[500px] lg:w-[400px]"
            />
          </div>
        </Col>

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
