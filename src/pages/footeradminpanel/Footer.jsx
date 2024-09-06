import { Col, Row } from "antd";

const Footer = () => {
  return (
    <div>
      <Row className="px-6  pt-8 w-full  h-16  flex items-center bg-[#F6F6F6] xs:h-24  xs: justify-center md:justify-between lg:justify-between">
        <Col 
        md={16}

        xs={24}
         sm={24} 
        // lg={12}
        //  xl={10}
        >
          <p className="text-slate-400 ml-8 font-lato w-full lg:mt-0 sm:mt-1 xs:mt-1">
            2024 © Preferental Technologies (Pty) Ltd.
          </p>
        </Col>
        <Col
        md={8}
          xs={24}
         
          // lg={10}
          // xl={12}
          className="flex  justify-between md:justify-center   lg:justify-between "
        >
          <p className="text-slate-400 font-lato md:space-x-3">
            <a href="#terms" className="xs:px-4">
              Terms & Conditions
            </a>

            <a href="#privacy" className="xs:px-4">
              Privacy Policy
            </a>

            <a href="#legal" className="xs:px-4">
              License
            </a>
          </p>
        </Col>
      </Row>
    </div>
  );
};

export default Footer;
