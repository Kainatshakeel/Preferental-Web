// import React from "react";
// import { Layout, Row, Col, Button } from "antd";
// import { image } from "../assets/image";
// import { ArrowDownOutlined, RightCircleOutlined } from "@ant-design/icons";

// const { Content } = Layout;

// const Benefits = () => {
//   return (
//     <Layout className="p-6 sm:p-8 lg:p-20 h-screen bg-yellow-200 w-full flex justify-center items-center">
//       <Content className="px-4 bg-red sm:px-6 lg:px-12 w-full max-w-[1200px]">
//         <Row
//           gutter={[32, 32]}
//           className="w-full h-full flex items-center justify-center"
//         >
//           <Col
//             xs={24}
//             sm={24}
//             md={12}
//             lg={8}
//             className="flex flex-col border w-auto border-red m-auto "
//           >
//             <h1 className="text-4xl w-[110%] mb-8 pl-1 text-blue-500 font-semibold">
//               Features & Benefits
//             </h1>
//             <div className="w-[112%]">
//               <h2 className="text-2xl text-gray-700 font-semibold">
//                 1. Dashboard Access
//               </h2>
//               <p className="text-xl ml-5 text-gray-600">
//                 Centralized hub for initiating and managing tenant screenings.
//               </p>
//               <h2 className="text-2xl text-gray-700 font-semibold mt-7">
//                 2. Start Screening
//               </h2>
//               <p className="text-xl ml-5 text-gray-600">
//                 Comprehensive background, financial stability, and rental
//                 history check.
//               </p>
//               <h2 className="text-2xl text-gray-700 font-semibold mt-7">
//                 3. Secure Payment Gateway
//               </h2>
//               <p className="text-xl ml-5 text-gray-600">
//                 Easy and secure fee collection for screening services.
//               </p>
//             </div>
//             <div className="-ml-2 relative w-[20vw]">
//               <Button
//                 className="border-[#1198FE] text-[#1198FE] mt-8 mr-5 h-10 w-40 hidden md:block"
//                 type="default"
//               >
//                 Continue <ArrowDownOutlined />
//               </Button>
//             </div>
//           </Col>

//           <Col
//             xs={24}
//             sm={24}
//             md={12}
//             lg={14}
//             className="flex-grow text-center m-auto mt-7"
//           >
//             <div className="flex flex-col-reverse justify-center items-center md:flex-col">
//               <div className="mt-8 w-full flex justify-center">
//                 <Button
//                   type="primary"
//                   className="bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] text-white px-4 py-2 rounded w-full h-16 md:h-auto md:w-auto"
//                   size="large"
//                 >
//                   Start Screening Now
//                   <RightCircleOutlined
//                     style={{
//                       color: "#FFF400",
//                       fontSize: "12px",
//                     }}
//                   />
//                 </Button>
//               </div>
//               <div className="mt-7 w-full sm:mx-auto flex justify-center">
//                 <img
//                   src={image.MacBook}
//                   alt="App Dashboard"
//                   className="max-w-full h-auto sm:max-w-lg lg:max-w-2xl"
//                 />
//               </div>
//             </div>
//           </Col>
//         </Row>
//       </Content>
//     </Layout>
//   );
// };

// export default Benefits;

import React from "react";
import { Layout, Row, Col, Button } from "antd";
import { image } from "../assets/image";
import { ArrowDownOutlined, RightCircleOutlined } from "@ant-design/icons";

const { Content } = Layout;

//const Benefits = () => {
const Benefits = ({ section4Ref }) => {
  const scrollToSection4 = () => {
    if (section4Ref.current) {
      section4Ref.current.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <Layout className="p-6 sm:p-8 lg:p-20 h-full lg:h-full sm:h-full  w-full  bg-gradient-to-b from-[#FFFFFF] to-[#E2E8F0] flex justify-center items-center">
      <Content className="px-4 sm:px-6 lg:px-12 w-full max-w-[1200px]">
        <Row
          gutter={[16, 16]}
          className="w-auto h-full flex items-center justify-center md:justify-center"
        >
          <Col
            xs={24}
            sm={24}
            md={15}
            lg={9}
            xl={9}
            className="flex flex-col justify-center items-center m-4 "
          >
            <h1 className=" flex text-4xl w-[120%]  sm:w-[50vw] lg:mr-20 justify-center mt-5 xl:text-4xl mb-8  text-blue-500 font-semibold">
              Features & Benefits
            </h1>
            <div className="w-[100%] sm:w-[100%] lg:w-[112%]  m-auto ">
              <h2 className="text-2xl lg:text-2xl xl:text-2xl text-gray-700 font-semibold">
                1. Dashboard Access
              </h2>
              <p className="text-xl xl:text-2xl ml-8 mt-3 text-gray-600">
                Centralized hub for initiating and managing tenant screenings.
              </p>
              <h2 className="text-2xl lg:text-2xl xl:text-2xl text-gray-700 font-semibold mt-7">
                2. Start Screening
              </h2>
              <p className="text-xl xl:text-2xl ml-8 mt-3 text-gray-600">
                Comprehensive background, financial stability, and rental
                history check.
              </p>
              <h2 className="text-2xl lg:text-2xl xl:text-2xl text-gray-700 font-semibold mt-7">
                3. Secure Payment Gateway
              </h2>
              <p className="text-xl xl:text-2xl ml-8 mt-3 text-gray-600">
                Easy and secure fee collection for screening services.
              </p>
            </div>
            <div className="-ml-52  w-[20vw]">
              <Button
                className="border-[#1198FE] right-4 px-2 bg-transparent text-md text-[#1198FE] mt-8 h-10 w-32 lg:w-28 xl:w-32 xl:h-11 hidden lg:block"
                type="default"
                onClick={scrollToSection4} // Scroll to Section4 on click
              >
                Continue
                <ArrowDownOutlined className="space-x-2 ml-2 text-start" />
              </Button>
            </div>
          </Col>
          <Col
            xs={24}
            sm={24}
            md={16}
            lg={14}
            xl={12}
            className="flex-grow text-center m-auto mt-7 flex flex-col items-center"
          >
            <div className="flex flex-col-reverse justify-center items-center sm:justify-center md:flex-col">
              <div className="mt-8 w-full sm:w-full lg:w-auto flex justify-center">
                <Button
                  type="primary"
                  className="bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] text-white text-lg px-4 py-2 rounded-lg w-full h-16 md:h-full md:w-full"
                  size="large"
                >
                  Start Screening Now
                  <RightCircleOutlined
                    style={{
                      color: "#FFF400",
                      fontSize: "12px",
                    }}
                  />
                </Button>
              </div>

              <div className="mt-7 w-[100%] h-full sm:mx-auto items-center flex justify-center object-contain">
                <img
                  src={image.Screen}
                  alt="App Dashboard"
                  className="max-w-full h-full lg:[100%] xl:h-[50%] sm:w-[100%] xs:w-full md:w-[100%] lg:w-[80%] xl:w-[90%] "
                />
              </div>
            </div>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default Benefits;
