import React, { forwardRef } from "react";
import { Row, Col, Button } from "antd";
import { CIcon } from "@coreui/icons-react";
import { cilShieldAlt } from "@coreui/icons";
import { image } from "../../assets/image";
import {
  FacebookOutlined,
  LinkedinOutlined,
  InstagramOutlined,
  YoutubeOutlined,
} from "@ant-design/icons";

const AppFooter = forwardRef((props, ref) => (
  <section ref={ref}>
    <Row className="flex flex-row bg-white justify-center">
      <Col
        xs={16}
        sm={16}
        md={5}
        lg={10}
        className="flex lg:mr-2   lg:mt-10 mt-4 mb-3 justify-center"
      >
        <h3 className="font-semibold  font-Lato text-[#555555] text-4xl lg:text-4xl sm:text-4xl text-center">
          Our Screening Partners:
        </h3>
      </Col>
      <Col
        xs={20}
        sm={20}
        md={8}
        lg={8}
        className="flex justify-center xs:justify-center md:m-10 sm:justify-center  w-full"
      >
        <div className="flex sm:flex justify-center lg:justify-start lg:gap-28 gap-7 sm:justify-center w-[120%] lg:w-[100%] mt-1 mb-3">
          <img
            src={image.Tpnlogo}
            alt="TPN"
            className="h-8 w-28 sm:h-8 sm:w-24 sm:mb-0 lg:h-10 lg:w-32"
          />
          <img
            src={image.Payfast}
            alt="Payfast"
            className="h-8 w-24 sm:h-7 sm:w-20 lg:h-10 lg:w-28"
          />
        </div>
      </Col>
    </Row>
    <hr className=" border-gray-300 w-full lg:hidden md:hidden  sm:my-6 md:my-8 lg:my-0" />

    <div className="bg-gradient-to-b from-[#F3F6F9] to-[#E2E8F0]">
      <Col xs={24} md={10} lg={10} className="flex justify-center pt-8">
        <img
          src={image.LogoBlue}
          alt="Preferental"
          className="w-[200px] sm:w-[180px] md:w-[260px] lg:w-[270px] h-[50px] sm:h-[70px] md:h-[70px] lg:h-[70px]"
        />
      </Col>
      <Row className="md:px-8 sm:mt-5 lg:mt-24 sm:items-center m-auto">
        <Col
          xs={24}
          sm={24}
          md={12}
          lg={10}
          className="flex flex-col sm:flex-row mt-8 lg:ml-10  justify-center sm:items-center"
        >
          <ul className="flex flex-col sm:flex-row justify-center items-center sm:text-center text-xl text-[#555555] sm:text-2xl md:text-sm font-semibold space-y-8 sm:space-y-0 sm:space-x-8 md:space-x-16">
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

        <Col
          xs={24}
          sm={24}
          md={12}
          lg={12}
          className="flex  md:justify-end  justify-center mt-8 md:mt-0"
        >
          <div className="flex  justify-center space-x-5  mb-3 ">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                type="primary"
                className="bg-transparent flex items-center justify-center p-2 rounded-full"
                icon={
                  <img
                    src={image.facebook}
                    alt="Facebook"
                    className="w-8 h-8"
                  />
                }
              />
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                type="primary"
                className="bg-transparent flex items-center justify-center p-2 rounded-full"
                icon={
                  <img
                    src={image.linkedin}
                    alt="LinkedIn"
                    className="w-8 h-8"
                  />
                }
              />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                type="primary"
                className="bg-transparent flex items-center justify-center p-2 rounded-full"
                icon={
                  <img
                    src={image.instagram}
                    alt="Instagram"
                    className="w-8 h-8"
                  />
                }
              />
            </a>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                type="primary"
                className="bg-transparent flex items-center justify-center p-2 rounded-full"
                icon={
                  <img src={image.youtube} alt="YouTube" className="w-8 h-8" />
                }
              />
            </a>
          </div>
        </Col>
      </Row>

      <hr style={{ borderTop: "1px solid #d9d9d9", marginTop: "4px" }} />
      <Row className="px-10 py-5 h-32 flex justify-center ">
        <Col
          xs={24}
          md={12}
          lg={10}
          className="flex justify-center  sm:ml-0  w-auto md:justify-center lg:justify-start "
        >
          <p className="text-slate-400 ml-5 lg:ml-12 md:space-x-3">
            <a href="#terms">Terms & Conditions</a>
            <span className="mx-2">|</span>
            <a href="#privacy">Privacy Policy</a>
            <span className="mx-1.5">|</span>
            <a href="#legal">Legal</a>
          </p>
        </Col>

        <Col
          xs={24}
          sm={24}
          md={20}
          lg={12}
          className="flex justify-center md:justify-center lg:justify-end"
        >
          <p className="text-slate-400 -mt-7  lg:mt-0 sm:-mt-7 xs:-mt-7 md:-mt-7">
            2024 © Preferental Technologies (Pty) Ltd.
          </p>
        </Col>
      </Row>
    </div>
  </section>
));

export default AppFooter;
