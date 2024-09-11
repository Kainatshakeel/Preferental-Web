// import React from "react";
// import { Layout, Row, Col, Button, Typography } from "antd";
// import { RightCircleOutlined } from "@ant-design/icons";
// import { image } from "../assets/image";

// const { Content } = Layout;
// const { Paragraph } = Typography;

// const Page1 = () => {
//   return (
//     <Layout className="max-w-full p-6 border-[5px] border-black bg-gradient-to-b from-[#E2E8F0] to-[#FFFFFF]">
//       <Content className="px-10  sm:px-6 border-[10px] border-blue-400 ">
//         <div className="flex justify-center ">
//           <div className="m-auto">
//             <div className="flex flex-col m-auto lg:w-[95%] md:w-[100%]  sm:[50%]  xl:w-[75%] 2xl:w-[70%] space-y-4 sm:space-y-6">
//               <h1 className="text-[#1988FE] font-semibold xs:text-2xl text-3xl sm:text-2xl md:text-4xl lg:text-5xl xxl:text-5xl">
//                 Revolutionise your tenant screening
//               </h1>
//               <Paragraph className="text-[#555555] lg:w-[115%] md:w-[110%] xl:w-[100%] 2xl:w-[100%]  font-semibold lg:text-start sm:text-center xs:text-center text-lg sm:text-lg md:text-xl lg:text-2xl">
//                 Accurate, Comprehensive Tenant Screening for Secure Property
//                 Management at just R249 per screening
//               </Paragraph>

//               <div className="flex flex-col w-full space-y-4 lg:w-[90%] sm:w-[50%] xs:h-[90%] md:flex-row md:space-y-0 md:space-x-4">
//                 <Button
//                   type="primary"
//                   className="bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] text-white text-lg px-4 py-2 rounded-lg w-full h-16 md:h-full md:w-full"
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
//                 <Button
//                   type="default"
//                   className="border-none bg-[#E8E9F1] text-black font-semibold text-lg px-4 py-2 rounded-lg w-full h-16 md:h-full md:w-full"
//                   size="large"
//                 >
//                   Download our App
//                   <RightCircleOutlined
//                     style={{ color: "#555555", fontSize: "12px" }}
//                   />
//                 </Button>
//               </div>
//             </div>
//           </div>

//           <div>
//             <img
//               src={image.Page}
//               alt="Phone"
//               preview={false}
//               className="max-w-xs sm:max-w-sm md:max-w-md lg:max-w-[45vw] object-contain"
//             />
//           </div>
//         </div>
//       </Content>
//     </Layout>
//   );
// };

// export default Page1;

import React from "react";
import { Layout, Button, Typography } from "antd";
import { RightCircleOutlined } from "@ant-design/icons";
import { image } from "../assets/image";
import { useNavigate } from "react-router-dom";

const { Content } = Layout;
const { Paragraph } = Typography;

const Page1 = () => {
  const navigate = useNavigate();

  const handleButtonClick = () => {
    navigate("/dashboard"); // Navigates to the About page
  };

  return (
    <Layout className="max-w-full min-w-screen p-6 h-full lg:h-screen bg-gradient-to-b from-[#E2E8F0] to-[#FFFFFF]">
      <Content className="flex justify-center items-center lg:px-10 sm:px-2 xs:px-3">
        <div className="flex flex-col-reverse font-lato lg:flex-row  w-full lg:max-w-[90%] space-y-8 lg:space-y-0 lg:space-x-8">
          <div className="lg:w-[60%] space-y-4 flex flex-col lg:text-start  text-center sm:text-center xs:text-center justify-center md:w-[100%]  sm:w-[100%]  xl:w-[65%] 2xl:w-[60%]  ">
            <h1 className="text-[#1988FE] font-semibold  drop-shadow-2xl lg:w-[35vw]  xl:w-[35vw] 2xl:w-[25vw] text-3xl sm:text-4xl lg:text-5xl">
              Revolutionise your tenant screening
            </h1>
            <Paragraph className="text-[#555555] font-lato lg:w-[40vw] xl:w-[35vw]  2xl:w-[28vw] font-semibold text-lg sm:text-xl lg:text-2xl">
              Accurate, Comprehensive Tenant Screening for Secure Property
              Management at just R249 per screening.
            </Paragraph>

            <div className="flex  flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
              <Button
                type="primary"
                className="bg-gradient-to-r from-[#2BBDF2] to-[#1988FE] font-lato text-white text-lg px-4 py-2 rounded-lg w-full lg:h-14 h-16"
                size="large"
                onClick={handleButtonClick}
              >
                Start Screening Now
                <RightCircleOutlined
                  style={{ color: "#FFF400", fontSize: "12px" }}
                />
              </Button>
              <Button
                type="default"
                className="border-none bg-[#E8E9F1] font-lato text-black font-semibold text-lg px-4 py-2 rounded-lg w-full lg:h-14 h-16"
                size="large"
              >
                Download our App
                <RightCircleOutlined
                  style={{ color: "#555555", fontSize: "12px" }}
                />
              </Button>
            </div>
          </div>

          <div className="lg:w-[60%] flex justify-center">
            <img
              src={image.Page}
              alt="Phone"
              className="max-w-xs h-auto sm:max-w-sm md:max-w-md lg:max-w-[45vw] object-contain"
            />
          </div>
        </div>
      </Content>
    </Layout>
  );
};

export default Page1;
