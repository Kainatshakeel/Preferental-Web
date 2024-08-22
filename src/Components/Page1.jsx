// import React from "react";
// import { Layout, Row, Col, Button, Typography, Image } from "antd";
// import { RightCircleOutlined } from "@ant-design/icons";
// import { image } from "../assets/image";

// const { Content } = Layout;
// const { Paragraph } = Typography;

// const Page1 = () => {
//   return (
//     <Layout className="min-h-screen bg-gradient-to-b from-[#E2E8F0] to-[#FFFFFF]">
//       <Content className="flex flex-col justify-center items-center p-4">
//         <Row
//           gutter={16}
//           align="middle"
//           justify="center"
//           className="flex-grow flex-col-reverse md:flex-row "
//         >
//           {/* Left Section */}
//           <Col xs={24} md={12} className="p-10 text-center md:text-left">
//             <div className="flex flex-col items-center md:items-start space-y-6">
//               <h1 className="text-[#1988FE] text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold">
//                 Revolutionise your tenant screening
//               </h1>
//               <Paragraph className="text-[#555555] text-lg sm:text-lg md:text-xl lg:text-2xl">
//                 Accurate, Comprehensive Tenant Screening for Secure Property
//                 Management at just R249 per screening
//               </Paragraph>
//               <div className="flex flex-col space-y-4 w-full max-w-xs md:flex-row md:space-y-0 md:space-x-4">
//                 <Button
//                   className="bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] text-white px-4 py-2 rounded w-full h-[68px] sm:h-[68px] md:h-24 md:w-auto"
//                   size="large"
//                 >
//                   Start Screening{" "}
//                   <RightCircleOutlined
//                     style={{ color: "#FFF400", fontSize: "12px" }}
//                   />
//                 </Button>
//                 <Button
//                   className="border-none bg-[#E8E9F1] text-black px-4 py-2 rounded w-full h-[68px] sm:h-[68px] md:h-24 md:w-auto"
//                   size="large"
//                 >
//                   Download our APP{" "}
//                   <RightCircleOutlined
//                     style={{ color: "#555555", fontSize: "12px" }}
//                   />
//                 </Button>
//               </div>

//               {/* <div className="flex flex-col space-y-4 w-full max-w-xs md:flex-row md:space-y-0 md:space-x-4">
//                 <Button
//                   className="bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] text-white px-4 py-2 rounded w-full sm:h-24 md:w-auto"
//                   size="large"
//                 >
//                   Start Screening{" "}
//                   <RightCircleOutlined
//                     style={{ color: "#FFF400", fontSize: "12px" }}
//                   />
//                 </Button>
//                 <Button
//                   className="border-none bg-[#E8E9F1] text-black px-4 py-2 rounded w-full md:w-auto"
//                   size="large"
//                 >
//                   Download our APP{" "}
//                   <RightCircleOutlined
//                     style={{ color: "#555555", fontSize: "12px" }}
//                   />
//                 </Button>
//               </div> */}
//             </div>
//           </Col>

//           {/* Right Section */}
//           <Col xs={24} md={12} className="flex justify-center mt-10 md:mt-0">
//             <Image
//               src={image.Page}
//               alt="Phone"
//               preview={false}
//               className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg object-contain"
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

const { Content } = Layout;
const { Paragraph } = Typography;

const Page1 = () => {
  return (
    <Layout className="min-h-screen bg-gradient-to-b from-[#E2E8F0] to-[#FFFFFF]">
      <Content className="flex flex-col justify-center items-center p-4">
        <Row
          gutter={16}
          align="middle"
          justify="center"
          className="flex-grow flex-col-reverse md:flex-row"
        >
          {/* Left Section */}
          <Col
            xs={24}
            md={12}
            className="p-5 text-center sm:mt-14 md:text-left"
          >
            <div className="flex flex-col items-center md:items-start space-y-4">
              <h1 className="text-[#1988FE] text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold">
                Revolutionise your tenant screening
              </h1>
              <Paragraph className="text-[#555555] text-lg sm:text-lg md:text-xl lg:text-2xl">
                Accurate, Comprehensive Tenant Screening for Secure Property
                Management at just R249 per screening
              </Paragraph>
              <div className="flex flex-col space-y-2 w-full max-w-xs md:flex-row md:space-y-0  md:space-x-2">
                <Button
                  className="bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] text-white px-4 py-2 rounded w-full h-[68px] sm:h-[68px] md:h-24 md:w-auto"
                  size="large"
                >
                  Start Screening{" "}
                  <RightCircleOutlined
                    style={{ color: "#FFF400", fontSize: "12px" }}
                  />
                </Button>
                <Button
                  className="border-none bg-[#E8E9F1] text-black px-4 py-2 rounded w-full h-[68px] sm:h-[68px] md:h-24 md:w-auto"
                  size="large"
                >
                  Download our APP{" "}
                  <RightCircleOutlined
                    style={{ color: "#555555", fontSize: "12px" }}
                  />
                </Button>
              </div>
            </div>
          </Col>

          {/* Right Section */}
          <Col xs={24} md={12} className="flex justify-center -mt-16 md:mt-0">
            <Image
              src={image.Page}
              alt="Phone"
              preview={false}
              className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg object-contain"
            />
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default Page1;
