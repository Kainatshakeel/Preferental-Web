import React from "react";
import { Layout, Row, Col, Button, Typography, Image } from "antd";
import { RightCircleOutlined } from "@ant-design/icons";
import { image } from "../assets/image";

const { Content } = Layout;
const { Paragraph } = Typography;

const Benefits = () => {
  return (
    <Layout className=" max-w-full bg-gradient-to-b from-[#E2E8F0] to-[#FFFFFF]">
      {" "}
      <Content className="px-4 sm:px-6 h-full m-auto lg:px-10">
        <Row
          gutter={[32, 32]}
          className="flex-grow flex-col-reverse  align-middle md:flex-row"
        >
          <Col
            xs={24}
            sm={24}
            md={14}
            lg={11}
            xl={10}
            xxl={12}
            className="flex justify-center md:justify-end m-auto p-5 lg:w-[40%] w-auto h-[100%] xl:h-[50vh] text-center md:text-left"
          >
            <div className="flex flex-col items-center w-[90%] md:items-start space-y-4 sm:space-y-6">
              <h1
                style={{}}
                className="text-[#1988FE] text-3xl xxl:text-5xl xs:text-3xl sm:text-xl md:text-3xl lg:text-5xl font-semibold"
              >
                Revolutionise your tenant screening
              </h1>
              <Paragraph className="text-[#555555] w-[105%] xl:w-[35vw] font-semibold lg:text-start text-center text-lg sm:text-lg md:text-xl lg:text-2xl">
                Accurate, Comprehensive Tenant Screening for Secure Property
                Management at just R249 per screening
              </Paragraph>
              <div className="flex flex-col w-full space-y-4 lg:w-[90%] sm:w-[50%] xs:h-[90%] md:flex-row md:space-y-0 md:space-x-4">
                <Button
                  type="primary"
                  className="bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] text-white text-lg px-4 py-2 rounded-lg w-full h-16 md:h-full md:w-full"
                  size="large"
                >
                  Start Screening Now
                  <RightCircleOutlined
                    style={{
                      color: "#FFF400",
                      fontSize: "12px",
                    }}
                  />
                </Button>
                <Button
                  type="default"
                  className="border-none bg-[#E8E9F1] text-black font-semibold text-lg px-4 py-2 rounded-lg w-full h-16 md:h-full md:w-full"
                  size="large"
                >
                  Download our App
                  <RightCircleOutlined
                    style={{ color: "#555555", fontSize: "12px" }}
                  />
                </Button>
              </div>
            </div>
          </Col>
          <Col
            xs={24}
            sm={24}
            md={12}
            lg={12}
            className="flex-grow flex justify-center sm:justify-center md:justify-end"
          >
            <img
              src={image.Page}
              alt="Phone"
              preview={false}
              className="max-w-xs sm:max-w-sm md:max-w-md lg:max-w-[45vw] object-contain"
            />
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default Benefits;
