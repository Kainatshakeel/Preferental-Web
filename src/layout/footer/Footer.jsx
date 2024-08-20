import React, { forwardRef } from "react";
import { Row, Col } from "antd";

import { image } from "../../assets/image";
import {
  FacebookOutlined,
  LinkedinOutlined,
  InstagramOutlined,
  YoutubeOutlined,
} from "@ant-design/icons";

const AppFooter = forwardRef((props, ref) => (
  <section ref={ref}>
    <Row className=" flex bg-[#FFFFFF] justify-center  flex-col-3 p-8 ">
      <Col xs={12} sm={6} md={5} lg={8} className="flex justify-center ">
        <h3 className="font-semibold font-Lato text-[#bbbbbb] text-4xl">
          Our Screening Partners:
        </h3>
      </Col>
      <Col xs={12} sm={6} md={3} lg={5} className="flex justify-center ">
        <img src={image.Tpnlogo} alt="TPN" className="h-12  w-40 " />
      </Col>{" "}
      <Col xs={12} sm={6} md={3} lg={5} className="flex justify-center ">
        <img
          src={image.Payfast}
          alt="Payfast"
          style={{ height: "40px", maxWidth: "80%" }}
        />
      </Col>
    </Row>
    <div className="bg-gradient-to-b  from-[#F3F6F9] to-[#E2E8F0]">
      <Row>
        <Col
          xs={24}
          md={10}
          lg={10}
          className=" flex ml-6 mt-5 justify-center "
        >
          <img
            src={image.LogoBlue}
            alt="Preferental"
            className="w-[260px] sm:w-[150px]  h-[70px] lg:w-[270px]"
          />
        </Col>
      </Row>
      <Row className="p-10 mt-1 m-auto flex justify-center">
        <Col xs={24} md={12} lg={10}>
          <ul className="pl-8 m-auto flex font-semibold justify-between">
            <li>
              <a href="#how-itworks">How it works</a>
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

        <Col xs={24} md={20} lg={10} className="flex justify-end">
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FacebookOutlined
              style={{
                fontSize: "24px",
                margin: "0 5px",
                color: "#1988FE",
              }}
            />
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedinOutlined
              style={{ fontSize: "24px", margin: "0 10px", color: "#1988FE" }}
            />
          </a>

          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramOutlined
              style={{ fontSize: "24px", margin: "0 10px", color: "#1988FE" }}
            />
          </a>
          <a
            href="https://www.youtube.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <YoutubeOutlined
              style={{ fontSize: "24px", margin: "0 10px", color: "#1988FE" }}
            />
          </a>
        </Col>
      </Row>

      <hr style={{ borderTop: "1px solid #d9d9d9" }} />
      <Row className="p-10 m-auto  ml-2 flex justify-center">
        <Col xs={24} md={12} lg={9}>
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
          </p>
        </Col>

        <Col xs={24} md={20} lg={10} className="flex justify-end">
          <p className="text-slate-400">
            {" "}
            <a>2024 © Preferental Technologies (Pty) Ltd.</a>
          </p>
        </Col>
      </Row>
    </div>
  </section>
));

export default AppFooter;
