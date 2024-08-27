// import React from "react";
// import { Layout, Row, Col, Button, Typography, Image } from "antd";
// import { RightCircleOutlined } from "@ant-design/icons";
// import { image } from "../assets/image";
// import Navbar from "../Components/Nav";
// const { Content } = Layout;
// const { Paragraph } = Typography;

// const Page1 = () => {
//   return (
//     <Layout className="min-h-screen max-w-full bg-gradient-to-b from-[#E2E8F0] to-[#FFFFFF]">
//       <Navbar />
//       <Content className="flex flex-col justify-center items-center p-4">
//         <Row gutter={16} className="flex-grow flex-col-reverse md:flex-row">
//           {/* Left Section */}
//           <Col
//             xs={24}
//             md={12}
//             lg={10}
//             className="flex justify-center md:justify-end m-auto p-5 lg:w-[80%] h-[100%] text-center md:text-left"
//           >
//             <div className="flex flex-col items-center w-[90%] md:items-start space-y-4 sm:space-y-6">
//               <h1 className="text-[#1988FE] text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold">
//                 Revolutionise your tenant screening
//               </h1>
//               <Paragraph className="text-[#555555] font-semibold text-base sm:text-lg md:text-xl lg:text-2xl">
//                 Accurate, Comprehensive Tenant Screening for Secure Property
//                 Management at just R249 per screening
//               </Paragraph>

//               <div className="flex flex-col space-y-4 lg:w-[90%] md:flex-row md:space-y-0 md:space-x-4">
//                 <Button
//                   className="bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] text-white rounded sm:w-full md:w-auto"
//                   size="large"
//                   style={{
//                     padding: "12px 24px",
//                     fontSize: "18px",
//                     width: "100%",
//                     height: "48px",
//                   }}
//                 >
//                   Start Screening{" "}
//                   <RightCircleOutlined
//                     style={{ color: "#FFF400", fontSize: "12px" }}
//                   />
//                 </Button>
//                 <Button
//                   className="border-none bg-[#E8E9F1] text-black rounded sm:w-full md:w-auto"
//                   size="large"
//                   style={{
//                     padding: "12px 24px",
//                     fontSize: "18px",
//                     width: "100%",
//                     height: "48px",
//                   }}
//                 >
//                   Download our APP{" "}
//                   <RightCircleOutlined
//                     style={{ color: "#555555", fontSize: "12px" }}
//                   />
//                 </Button>
//               </div>
//             </div>
//           </Col>

//           {/* Right Section */}
//           <Col
//             xs={24}
//             md={12}
//             lg={12}
//             className="flex h-[60vh] sm:h-[70vh] md:h-[90vh] justify-center items-center md:mt-0"
//           >
//             <Image
//               src={image.Page}
//               alt="Phone"
//               preview={false}
//               className="max-w-xs sm:max-w-sm md:max-w-md lg:max-w-[45vw] object-cover"
//             />
//           </Col>
//         </Row>
//       </Content>
//     </Layout>
//   );
// };

// export default Page1;

import React from "react";
import { Layout, Row, Col, Button, Typography, Image } from "antd";
import { RightCircleOutlined } from "@ant-design/icons";
import { image } from "../assets/image";
import Navbar from "../Components/Nav";
const { Content } = Layout;
const { Paragraph } = Typography;

const Benefits = () => {
  return (
    <Layout className="p-2 sm:p-8 lg:p-0 h-full lg:h-full border border-black  w-full bg-gradient-to-b from-[#FFFFFF] to-[#E2E8F0]">
      <Navbar />
      <Content className="px-4 sm:px-6 lg:px-12">
        <Row
          gutter={[32, 32]}
          className="flex-grow flex-col-reverse md:flex-row"
        >
          <Col
            xs={24}
            sm={24}
            md={12}
            lg={11}
            xl={10}
            className="flex justify-center md:justify-end m-auto p-5 lg:w-[80%] w-full h-[100%] text-center md:text-left"
          >
            <div className="flex flex-col items-center w-[90%] md:items-start space-y-4 sm:space-y-6">
              <h1 className="text-[#1988FE] text-3xl xs:text-3xl sm:text-xl md:text-4xl lg:text-5xl font-semibold">
                Revolutionise your tenant screening
              </h1>
              <Paragraph className="text-[#555555] font-semibold text-base sm:text-lg md:text-xl lg:text-2xl">
                Accurate, Comprehensive Tenant Screening for Secure Property
                Management at just R249 per screening
              </Paragraph>

              <div className="flex flex-col  w-full h-full space-y-4 lg:w-[90%] sm:w-[50%] xs:h-[90%] md:flex-row md:space-y-0 md:space-x-4">
                <Button
                  className="bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] text-white rounded sm:w-full md:w-auto"
                  size="large"
                  style={{
                    padding: "12px 24px",
                    fontSize: "18px",
                    width: "100%",
                    height: "50px",
                  }}
                >
                  Start Screening{" "}
                  <RightCircleOutlined
                    style={{ color: "#FFF400", fontSize: "12px" }}
                  />
                </Button>
                <Button
                  className="border-none bg-[#E8E9F1] text-black rounded sm:w-full md:w-auto"
                  size="large"
                  style={{
                    padding: "12px 24px",
                    fontSize: "18px",
                    width: "100%",
                    height: "50px",
                  }}
                >
                  Download our APP{" "}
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
            className="flex-grow flex justify-center sm:justify-center md:justify-end m-auto text-center"
          >
            <img
              src={image.Page}
              alt="Phone"
              preview={false}
              className="max-w-xs sm:max-w-sm md:max-w-md lg:max-w-[40vw] object-contain"
            />
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default Benefits;
