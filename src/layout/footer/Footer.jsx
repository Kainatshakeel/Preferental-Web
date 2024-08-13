import React from "react";
import { Layout, Row, Col } from "antd";
import {
  FacebookOutlined,
  LinkedinOutlined,
  InstagramOutlined,
  YoutubeOutlined,
} from "@ant-design/icons";

const { Footer } = Layout;

const AppFooter = () => {
  return (
    <Footer style={{ background: "white", padding: "40px 0" }}>
      <Row className=" flex justify-center bg-white ">
        <Col xs={12} sm={6} md={5} lg={10} className="flex  ">
          <h3 className="font-bold text-3xl">Our Screening Partners:</h3>
          <img
            src="src/assets/images/tpnlogo 1.png"
            alt="TPN"
            className="h-12 m-auto w-40 "
          />
        </Col>
        <Col xs={12} sm={6} md={3} lg={4}>
          <img
            src="src/assets/images/Full-Colour-on-White 1.png"
            alt="Payfast"
            style={{ height: "40px", maxWidth: "100%" }}
          />
        </Col>
      </Row>
      <Row
        justify="space-between"
        align="middle"
        gutter={[16, 24]}
        style={{ textAlign: "center" }}
      >
        <Col xs={24} md={12} lg={10}>
          <img
            src="src/assets/images/Preferental - Horizontal_Slogan 1.png"
            alt="Preferental"
            className="w-[250px] sm:w-[150px] ml-20 h-[100px] lg:w-[250px]"
          />
        </Col>
      </Row>
      <Row className="mt-24 ">
        <Col xs={24} md={12} lg={12}>
          <ul
            style={{
              listStyleType: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <li>
              <a href="#how-it-works">How it works</a>
            </li>
            <li>
              <a href="#benefits">Benefits</a>
            </li>
            <li>
              <a href="#faqs">FAQs</a>
            </li>
            <li>
              <a href="#login">Login</a>
            </li>
          </ul>
        </Col>

        <Col xs={24} md={24} lg={10} style={{ textAlign: "right" }}>
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FacebookOutlined style={{ fontSize: "24px", margin: "0 10px" }} />
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedinOutlined style={{ fontSize: "24px", margin: "0 10px" }} />
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramOutlined style={{ fontSize: "24px", margin: "0 10px" }} />
          </a>
          <a
            href="https://www.youtube.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <YoutubeOutlined style={{ fontSize: "24px", margin: "0 10px" }} />
          </a>
        </Col>
      </Row>

      <hr style={{ margin: "15px ", borderTop: "1px solid #d9d9d9" }} />
      <Row
        justify="start"
        className="flex flex-row"
        style={{ marginTop: "20px", marginLeft: "8%" }}
      >
        <Col xs={24} md={12} lg={22} className="flex flex-col">
          <p className="text-slate-400">
            <a href="#terms">Terms & Conditions </a>
            <a className="ml-4">|</a>{" "}
            <a className="ml-4" href="#privacy">
              Privacy Policy
            </a>
            <a className="ml-4">|</a>{" "}
            <a className="ml-4" href="#legal">
              Legal
            </a>
            <a className="flex  justify-end mb-10">
              2024 © Preferental Technologies (Pty) Ltd.
            </a>
          </p>
        </Col>
      </Row>
    </Footer>
  );
};

export default AppFooter;
