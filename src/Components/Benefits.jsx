import React from "react";
import { Layout, Row, Col, Button } from "antd";
import { image } from "../assets/image";
import { ArrowDownOutlined, RightCircleOutlined } from "@ant-design/icons";

const { Content } = Layout;

const Benefits = () => {
  return (
    <Layout className="p-6 sm:p-8 lg:p-20 h-auto lg:h-[710px] bg-gradient-to-b from-[#FFFFFF] to-[#E2E8F0]">
      <Content className="px-4 sm:px-6 lg:px-12">
        <Row gutter={[32, 32]} justify="center" className="flex-grow">
          <Col xs={24} sm={24} md={12} lg={10} className="flex flex-col m-auto">
            <h1 className="text-4xl mb-8 pl-3 text-blue-500 font-semibold">
              Features & Benefits
            </h1>
            <div className="pl-3">
              <h2 className="text-2xl text-gray-700 font-semibold">
                1. Dashboard Access
              </h2>
              <p className="text-xl ml-5 text-gray-600">
                Centralized hub for initiating and managing tenant screenings.
              </p>
              <h2 className="text-2xl text-gray-700 font-semibold mt-7">
                2. Start Screening
              </h2>
              <p className="text-xl ml-5 text-gray-600">
                Comprehensive background, financial stability, and rental
                history check.
              </p>
              <h2 className="text-2xl text-gray-700 font-semibold mt-7">
                3. Secure Payment Gateway
              </h2>
              <p className="text-xl ml-5 text-gray-600">
                Easy and secure fee collection for screening services.
              </p>
            </div>
            <Button
              className="border-[#1198FE] text-[#1198FE] mt-8 ml-3 h-10 w-40 bg-transparent relative hidden md:block"
              type="default"
            >
              Continue <ArrowDownOutlined />
            </Button>
          </Col>

          <Col
            xs={24}
            sm={24}
            md={12}
            lg={14}
            className="flex-grow  text-center m-auto mt-7"
          >
            <div className="flex flex-col-reverse justify-center items-center md:flex-col">
              <div className="mt-8 w-full flex justify-center">
                <Button
                  type="primary"
                  size="large"
                  className="bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] h-12 px-4 py-2 rounded-md w-full md:w-auto"
                >
                  Start Screening Now
                  <RightCircleOutlined
                    style={{
                      color: "#FFF400",
                      fontSize: "12px",
                    }}
                  />
                </Button>
              </div>
              <div className="mt-7 w-full flex justify-center">
                <img
                  src={image.MacBook}
                  alt="App Dashboard"
                  className="max-w-full h-auto sm:max-w-lg lg:max-w-2xl"
                />
              </div>
            </div>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default Benefits;
