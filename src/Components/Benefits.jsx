import React from "react";
import { Layout, Row, Col, Typography, Card, Button } from "antd";

const { Header, Content, Footer } = Layout;

const Dashboard = () => {
  return (
    <Layout className=" p-6 sm:p-8 lg:p-20 h-auto lg:h-[525px]">
      <Content style={{ padding: "20px 50px" }}>
        <Row gutter={[32, 32]} justify="center">
          <Col xs={24} sm={24} md={12} lg={9} className="flex m-auto flex-col">
            <h1 className="text-4xl mr-auto mb-8   text-blue-500 bg-transparent font-semibold">
              Features & Benefits
            </h1>
            <div>
              <h2 className="text-2xl text-zinc-700 font-semibold">
                1. Dashboard Access
              </h2>
              <p className="text-xl ml-5 text-zinc-600">
                Centralized hub for initiating and managing tenant screenings.
              </p>
              <h2 className="text-2xl text-zinc-700 font-semibold mt-7">
                2. Start Screening
              </h2>
              <p className="text-xl ml-5 text-zinc-600">
                Comprehensive background, financial stability, and rental
                history check.
              </p>
              <h2 className="text-2xl text-zinc-700 font-semibold mt-7">
                3. Secure Payment Gateway
              </h2>
              <p className="text-xl ml-5 text-zinc-600">
                Easy and secure fee collection for screening services.
              </p>
            </div>

            <div
              className="flex flex-row justify-start"
              style={{ textAlign: "center", marginTop: "50px" }}
            >
              <Button className="border-blue-500 text-blue-500" type="default">
                Continue
              </Button>
            </div>
          </Col>
          <Col xs={24} sm={24} md={12} lg={14} className="m-auto mt-7">
            <div style={{ textAlign: "center", marginTop: "30px" }}>
              <Button type="primary" size="large">
                Start Screening Now
              </Button>
            </div>
            <div className=" w-[600px] mt-7  mr-7 flex flex-row justify-start">
              <img
                src="src/assets/images/Macbook Laptop Screen Mockup 1.png"
                alt="Mobile App"
                className="w-[700px] sm:w-[500px] h-[400px] lg:w-[600px]"
              />
            </div>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default Dashboard;
