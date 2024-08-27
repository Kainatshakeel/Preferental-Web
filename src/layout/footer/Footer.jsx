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
    <Row className="flex flex-row items-center justify-center bg-white h-[32] p-7">
      <Col xs={16} sm={16} md={5} lg={10} className="flex justify-center ">
        <h3 className="font-semibold font-Lato text-[#555555] text-3xl mb-8 lg:text-2xl sm:text-4xl text-center">
          Our Screening Partners:
        </h3>
      </Col>
      <Col
        xs={24}
        sm={20}
        md={5}
        lg={8}
        className="flex justify-center sm:justify-between w-full"
      >
        <div className="flex sm:flex  gap-4 w-[110%] justify-between mb-3 items-center sm:space-x-4">
          <img
            src={image.Tpnlogo}
            alt="TPN"
            className="h-14 w-44 m-auto  sm:mb-0"
          />
          <img src={image.Payfast} alt="Payfast" className="h-14  w-36" />
        </div>
      </Col>
    </Row>
    <hr className=" border-gray-300 w-full  sm:my-6 md:my-8 lg:my-0" />

    <div className="bg-gradient-to-b from-[#F3F6F9] to-[#E2E8F0]">
      <Col xs={24} md={10} lg={10} className="flex justify-center pt-8">
        <img
          src={image.LogoBlue}
          alt="Preferental"
          className="w-[200px] sm:w-[180px] md:w-[260px] lg:w-[270px] h-[50px] sm:h-[70px] md:h-[70px] lg:h-[70px]"
        />
      </Col>
      <Row className="px-6 md:px-10 mt-4 justify-center">
        <Col
          xs={24}
          md={12}
          lg={10}
          className="flex flex-col sm:flex-row justify-center sm:items-center"
        >
          <ul className="flex flex-col sm:flex-row justify-center items-center sm:text-center text-xl sm:text-2xl md:text-sm font-semibold space-y-8 sm:space-y-0 sm:space-x-8 md:space-x-16">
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
          md={12}
          className="flex justify-center items-center md:justify-end mt-8 md:mt-0"
        >
          <div className="flex space-x-5">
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

      <hr style={{ borderTop: "1px solid #d9d9d9" }} />
      <Row className="p-10 flex justify-center">
        <Col
          xs={24}
          md={12}
          lg={11}
          className="flex justify-center md:justify-center  "
        >
          <p className="text-slate-400">
            <a href="#terms">Terms & Conditions</a>
            <span className="mx-3">|</span>
            <a href="#privacy">Privacy Policy</a>
            <span className="mx-3">|</span>
            <a href="#legal">Legal</a>
          </p>
        </Col>

        <Col
          xs={24}
          md={20}
          lg={11}
          className="flex justify-center md:justify-end"
        >
          <p className="text-slate-400">
            2024 © Preferental Technologies (Pty) Ltd.
          </p>
        </Col>
      </Row>
    </div>
  </section>
));

export default AppFooter;
