import { Col, Row } from 'antd'
import React from 'react'

const Footer = () => {
  return (
    <div> <Row className="px-6 py-5 h-24  flex ">  <Col
    xs={24}
    sm={24}
    md={20}
    lg={12}
    xl={10}
    className="flex justify-center  md:justify-center lg:justify-start"
  >
    <p className="text-slate-400 mt-2 font-lato lg:mt-0 sm:mt-1 xs:mt-1 md:mt-1">
      2024 © Preferental Technologies (Pty) Ltd.
    </p>
  </Col>
    <Col
      xs={24}
      md={12}
      lg={10}
      xl={12}
      className="flex lg:px-28 md:justify-center justify-center  lg:justify-start "
    >
      <p className="text-slate-400 font-lato md:space-x-3">
        <a href="#terms">Terms & Conditions</a>
        <span className="mx-2">|</span>
        <a href="#privacy">Privacy Policy</a>
        <span className="mx-2">|</span>
        <a href="#legal">License</a>
      </p>
    </Col>

  
  </Row></div>
  )
}

export default Footer