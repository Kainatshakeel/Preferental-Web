import React from "react";
import { Layout, Row, Col, Button, Typography, Image } from "antd";
import { RightCircleOutlined } from "@ant-design/icons";

import Navbar from "../Components/Nav";
import { image } from "../assets/image";

const { Content } = Layout;
const { Paragraph } = Typography;

const Page1 = () => {
  return (
    <Layout className="min-h-screen bg-gradient-to-b from-[#E2E8F0] to-[#FFFFFF]">
      <Navbar />
      <Content className="flex flex-col justify-center items-center p-4">
        <Row gutter={16} align="middle" justify="center" className="flex-grow ">
          <Col xs={24} sm={24} md={12} lg={10} className="p-10 ">
            <div className="flex flex-col items-start space-y-6 ml-3 ">
              <h1 className="text-[#1988FE] text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold">
                Revolutionise your tenant screening
              </h1>
              <Paragraph className="text-[#555555] text-lg sm:text-lg md:text-xl lg:text-2xl">
                Accurate, Comprehensive Tenant Screening for Secure Property
                Management at just R249 per screening
              </Paragraph>
              <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
                <Button
                  className="bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] text-white px-4 py-2 rounded"
                  size="large"
                  block
                >
                  Start Screening{" "}
                  <RightCircleOutlined
                    style={{ color: "#FFF400", fontSize: "12px" }}
                  />
                </Button>
                <Button
                  className="border-none bg-[#E8E9F1] text-black px-4 py-2 rounded"
                  size="large"
                  block
                >
                  Download our APP{" "}
                  <RightCircleOutlined
                    style={{ color: "#555555", fontSize: "12px" }}
                  />
                </Button>
              </div>
            </div>
          </Col>

          {/* Right Section */}
          <Col
            xs={24}
            sm={24}
            md={12}
            lg={10}
            className="flex mt-10 justify-center"
          >
            <Image
              src={image.Page}
              alt="Phone"
              preview={false}
              className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-xl object-contain"
            />
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default Page1;
