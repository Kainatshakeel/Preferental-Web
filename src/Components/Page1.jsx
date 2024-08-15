import React from "react";
import { Layout, Row, Col, Button, Typography, Image } from "antd";
import Navbar from "../Components/Nav";
import { image } from "../assets/image";

const { Header, Content } = Layout;
const { Title, Paragraph } = Typography;

function Page1() {
  return (
    <Layout className="min-h-screen bg-gradient-to-r from-[#E2E8F0] to-[#FFFFFF]">
      <Navbar />
      <Content className="p-4">
        <Row gutter={16} align="middle" justify="center" className="mt-12">
          <Col xs={24} sm={24} md={12} lg={8} className="p-6">
            <div className="flex flex-col items-start space-y-6">
              <h1 className="text-sky-500 text-4xl font-semibold">
                Revolutionise your tenant screening
              </h1>
              <Paragraph className="text-gray-600">
                Accurate, Comprehensive Tenant Screening for Secure Property
                Management at just R249 per screening
              </Paragraph>
              <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
                <Button
                  className="bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] text-white px-4 py-2 rounded"
                  size="large"
                  block
                >
                  Start Screening
                </Button>
                <Button
                  className="border border-black text-black px-4 py-2 rounded"
                  size="large"
                  block
                >
                  Download our APP
                </Button>
              </div>
            </div>
          </Col>

          {/* Right Section */}
          <Col xs={24} sm={24} md={12} lg={12} className="flex justify-center">
            <Image
              src={image.Page}
              alt="Phone"
              preview={false}
              className="w-full max-w-xs md:max-w-md lg:max-w-lg object-contain"
            />
          </Col>
        </Row>
      </Content>{" "}
    </Layout>
  );
}

export default Page1;
