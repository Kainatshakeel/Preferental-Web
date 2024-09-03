// import React from "react";
// import { Layout, Button, Row, Col } from "antd";
// import { image } from "../assets/image";
// import { ArrowDownOutlined } from "@ant-design/icons";

// const { Content } = Layout;
// const HowItWorks = ({ benefitsRef }) => {
//   const scrollToBenefits = () => {
//     if (benefitsRef.current) {
//       benefitsRef.current.scrollIntoView({ behavior: "smooth" });
//     }
//   };

//   return (
//     <Layout className="max-w-full h-full lg:h-screen sm:h-full xs:h-full p-6 bg-[#1988FE] ">
//       <Content className="flex justify-center  py-10 h-sm:py-3 h-md:py-14 h-lg:py-32  2xl:py-54  ">
//         <div className="flex flex-col lg:flex-row w-full  lg:max-w-[90%] space-y-8 lg:space-y-0 lg:space-x-4">
//           <div className="lg:w-[60%]  space-y-8">
//             <div className="text-white w-[100%] text-center lg:text-start flex-col justify-center sm:ml-9 mb-6 max-w-lg">
//               <h2
//                 className="text-3xl  md:text-3xl  lg:text-4xl xl:text-4xl mt-4 font-semibold mb-4"
//                 style={{ color: "#FFF400" }}
//               >
//                 How It Works
//               </h2>
//               <p className="text-base sm:text-2xl w-full md:text-xl lg:text-2xl">
//                 Simple Steps to Secure Tenant Screening for Reliable Property
//                 Management
//               </p>
//             </div>
//             <div className="flex flex-col  justify-center lg:ml-14  sm:w-[55vw] md:w-[50vw]  lg:w-[36vw]  ">
//               <img
//                 src={image.Work}
//                 className="lg:h-[85vh] relative h-md:h-[90vh]  2xl:h-[85vh] xl:h-[82vh]   sm:h-[60vh] md:h-[60vh]  object-contain "
//                 alt="Mobile App"
//               />
//               <Button
//                 className="border-white bg-transparent hidden md:block left-14 absolute text-[white] mt-8 h-10 w-32"
//                 type="default"
//                 onClick={scrollToBenefits}
//               >
//                 Continue
//                 <ArrowDownOutlined className="ml-2" />
//               </Button>
//             </div>
//           </div>

//           <div className="flex flex-col text-white justify-center lg:w-[50%] ">
//             {[
//               {
//                 step: 1,
//                 title: "Sign Up or Log In",
//                 description:
//                   "Create an account or log in to start using the Preferental Tenant Screenings.",
//               },
//               {
//                 step: 2,
//                 title: "Choose Screening Option",
//                 description:
//                   "Select either Pre-Screening for a quick check or Full-Screening for a comprehensive evaluation.",
//               },
//               {
//                 step: 3,
//                 title: "Submit Tenant Information",
//                 description:
//                   "Enter tenant details and upload required documents through our guided process.",
//               },
//               {
//                 step: 4,
//                 title: "Receive Screening Results",
//                 description:
//                   "Get a detailed report with credit scores, employment verification, and rental history to make informed decisions.",
//               },
//             ].map(({ step, title, description }) => (
//               <div>
//                 <div className="flex items-start  w-[110%]  ">
//                   <div className="flex justify-start mt-1 w-5 h-5 xl:w-6 xl:h-6 bg-[#FFF400] rounded-xl "></div>
//                   <div className="flex ml-2 ">
//                     <h4
//                       className="text-lg  xl:text-2xl font-semibold ml-2"
//                       style={{ color: "#FFF400" }}
//                     >
//                       Step {step}:
//                     </h4>
//                     <h4 className="text-lg w-auto ml-1 lg:text-2xl items-start font-semibold ">
//                       {title}
//                     </h4>
//                   </div>
//                 </div>
//                 <p className="text-lg xl:text-xl lg:mx-10  mb-3">
//                   {description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </Content>
//     </Layout>
//   );
// };

// export default HowItWorks;

import React from "react";
import { Layout, Button, Row, Col } from "antd";
import { image } from "../assets/image";
import { ArrowDownOutlined } from "@ant-design/icons";

const { Content } = Layout;

const Works = ({ benefitsRef, showContinueButton = true }) => {
  const scrollToBenefits = () => {
    if (benefitsRef.current) {
      benefitsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Layout className="max-w-full h-full lg:h-screen sm:h-full xs:h-full p-6 bg-[#1988FE] ">
      <Content className="flex justify-center  py-10 h-sm:py-3 h-md:py-14 h-lg:py-32    ">
        <div className="flex flex-col font-lato lg:flex-row w-full  lg:max-w-[90%] space-y-8 lg:space-y-0 lg:space-x-4">
          <div className="lg:w-[60%]  space-y-8">
            <div className="text-white w-[100%] text-center lg:text-start flex-col justify-center sm:ml-9 mb-6 max-w-lg">
              <h2
                className="text-3xl  md:text-3xl  lg:text-4xl xl:text-4xl mt-4  mb-4"
                style={{ color: "#FFF400" }}
              >
                How It Works
              </h2>
              <p className="text-lg sm:text-2xl w-full md:text-xl lg:text-2xl 2xl:text-2xl">
                Simple Steps to Secure Tenant Screening for Reliable Property
                Management
              </p>
            </div>
            <div className="flex flex-col  justify-center lg:ml-14  sm:w-[55vw] md:w-[50vw]  lg:w-[36vw]  ">
              <img
                src={image.Work}
                className="lg:h-[85vh] relative  2xl:h-[85vh] xl:h-[82vh]   sm:h-[60vh] md:h-[60vh]  object-contain "
                alt="Mobile App"
              />
              {showContinueButton && (
                <Button
                  className="border-white bg-transparent font-lato hidden md:block left-14 absolute text-[white] mt-56 h-md:mt-40 h-sm:mt-44 h-10 w-32"
                  type="default"
                  onClick={scrollToBenefits}
                >
                  Continue
                  <ArrowDownOutlined className="ml-2" />
                </Button>
              )}
            </div>
          </div>

          <div className="flex flex-col text-white  justify-center lg:w-[60%] 2xl:justify-center ">
            {[
              {
                step: 1,
                title: "Sign Up or Log In",
                description:
                  "Create an account or log in to start using the Preferental Tenant Screenings.",
              },
              {
                step: 2,
                title: "Choose Screening Option",
                description:
                  "Select either Pre-Screening for a quick check or Full-Screening for a comprehensive evaluation.",
              },
              {
                step: 3,
                title: "Submit Tenant Information",
                description:
                  "Enter tenant details and upload required documents through our guided process.",
              },
              {
                step: 4,
                title: "Receive Screening Results",
                description:
                  "Get a detailed report with credit scores, employment verification, and rental history to make informed decisions.",
              },
            ].map(({ step, title, description }) => (
              <div className="2xl:mb-10 " key={step}>
                <div className="flex items-start w-[100%]  ">
                  <div className="flex justify-start mt-1 w-5 h-5 xl:w-6 xl:h-6 bg-[#FFF400] rounded-xl "></div>
                  <div className="flex ml-2 ">
                    <h4
                      className="text-lg  xl:text-2xl  font-semibold ml-2"
                      style={{ color: "#FFF400" }}
                    >
                      Step {step}:
                    </h4>
                    <h4 className="text-lg w-auto ml-1 lg:text-2xl items-start font-semibold ">
                      {title}
                    </h4>
                  </div>
                </div>
                <p className="text-xl lg:text-xl 2xl:text-2xl  lg:mx-10 2xl:w-[23vw] xl:w-[27vw]  mb-3">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Content>
    </Layout>
  );
};

export default Works;
