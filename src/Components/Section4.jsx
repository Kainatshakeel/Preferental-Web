// import React, { forwardRef } from "react";
// import { Row, Col, Button } from "antd";
// import { image } from "../assets/image";

// const HowItWorks = forwardRef((props, ref) => (
//   <div
//     ref={ref}
//     className="bg-gradient-to-b from-[#2BBDF2] to-[#1F99FA] h-full w-full sm:p-8 m-auto lg:p-20"
//   >
//     <Row
//       gutter={[32, 32]}
//       className="flex justify-start flex-wrap px-3 items-center w-full h-full text-center "
//     >
//       <Col
//         xs={24}
//         sm={24}
//         lg={14}
//         xl={10}
//         className=" flex w-auto h-auto  m-auto align-top mb-auto sm:m-5 flex-col sm:items-center justify-center sm:justify-center lg:text-left "
//       >
//         <div className="text-white bg-red w-[45vw] ml-4 flex justify-center  flex-col mt-3  sm:space-y-2">
//           <h2
//             className="text-4xl mt-8 ml-4 items-center font-bold mb-2  sm:text-4xl "
//             style={{ color: "#FFF400" }}
//           >
//             Get the Preferental App
//           </h2>
//           <p className="text-xl sm:text-md lg:text-xl sm:p-4">
//             Manage tenant screenings on the go with our mobile app, available on
//             both Apple and Google Play stores.
//           </p>
//         </div>
//         <div className="flex flex-col  items-center sm:flex-row sm:items-start mt-5 ml-5 w-auto">
//           <div className="flex justify-center sm:block">
//             <img
//               src={image.QRcode}
//               alt="QR Code"
//               className="w-full hidden md:block sm:w-auto h-[120px] sm:h-[100px] lg:w-full lg:h-[150px]"
//             />
//           </div>
//           <div className="bg-white  hidden sm:block sm:ml-5 sm:w-[2px] h-[100px] lg:h-[150px]">
//             {" "}
//           </div>
//           <div className=" flex flex-row   sm:flex-col h-36 w-auto">
//             <Button
//               type="link"
//               className="p-1 w-[150px]  sm:w-[200px] h-[70px] lg:w-[250px] "
//               href="#"
//             >
//               <img
//                 src={image.Image1}
//                 alt="Google Play"
//                 className="w-full h-full object-contain"
//               />
//             </Button>
//             <Button
//               type="link"
//               className="p-1  w-[150px] sm:w-[200px] h-[70px] lg:w-[250px] sm:m-0"
//               href="#"
//             >
//               <img
//                 src={image.Image1}
//                 alt="Google Play"
//                 className="w-full h-full object-contain"
//               />
//             </Button>
//           </div>
//         </div>
//       </Col>

//       <Col
//         xs={24}
//         sm={24}
//         lg={10}
//         className="flex mx-auto lg:mt-8 sm:mt-0 w-auto h-full ml-auto justify-center"
//       >
//         <div className="w-[50vw] sm:w-[60vw] h-full lg:h-[71vh]  lg:w-[80vw]">
//           <img
//             src={image.PhoneMockup}
//             alt="Mobile App"
//             className="w-auto h-auto"
//           />
//         </div>
//       </Col>
//     </Row>
//   </div>
// ));

// export default HowItWorks;

import React, { forwardRef } from "react";
import { Row, Col, Button } from "antd";
import { image } from "../assets/image";

const HowItWorks = forwardRef((props, ref) => (
  <div
    ref={ref}
    className="bg-gradient-to-b from-[#2BBDF2] to-[#1F99FA] h-full w-full sm:p-8 m-auto lg:p-20"
  >
    <Row
      gutter={[32, 32]}
      className="flex justify-center items-center flex-wrap px-3 w-full h-full text-center"
    >
      <Col
        xs={24}
        sm={24}
        lg={14}
        xl={10}
        className="flex flex-col items-center justify-center m-auto my-2 sm:my-3 sm:m-5 lg:text-left"
      >
        <div className="text-white w-[80vw] lg:w-[42vw]  ml-4  m-auto flex justify-center flex-col mt-3 sm:space-y-2">
          <h2
            className="text-4xl mt-8 ml-4 items-center font-bold mb-2 sm:text-4xl"
            style={{ color: "#FFF400" }}
          >
            Get the Preferental App
          </h2>
          <p className="text-xl sm:text-md lg:text-xl sm:p-4">
            Manage tenant screenings on the go with our mobile app, available on
            both Apple and Google Play stores.
          </p>
        </div>
        <div className="flex flex-col items-center sm:flex-row sm:items-start mt-5 ml-5 w-auto">
          <div className="flex justify-center sm:block">
            <img
              src={image.QRcode}
              alt="QR Code"
              className="w-full hidden md:block sm:w-auto h-[120px] sm:h-[100px] lg:w-full lg:h-[150px]"
            />
          </div>
          <div className="bg-white hidden sm:block sm:ml-5 sm:w-[2px] h-[100px] lg:h-[150px]">
            {" "}
          </div>
          <div className="flex flex-row sm:flex-col h-36 w-auto">
            <Button
              type="link"
              className="p-1 w-[150px] sm:w-[200px] h-[70px] lg:w-[250px]"
              href="#"
            >
              <img
                src={image.Image1}
                alt="Google Play"
                className="w-full h-full object-contain"
              />
            </Button>
            <Button
              type="link"
              className="p-1 w-[150px] sm:w-[200px] h-[70px] lg:w-[250px] sm:m-0"
              href="#"
            >
              <img
                src={image.Image1}
                alt="Google Play"
                className="w-full h-full object-contain"
              />
            </Button>
          </div>
        </div>
      </Col>

      <Col
        xs={24}
        sm={24}
        lg={10}
        xl={10}
        className="flex justify-center items-center mx-auto lg:mt-8 sm:mt-0 w-auto h-full ml-auto"
      >
        <div className="w-[70vw] sm:w-[60vw] h-full lg:h-[71vh] lg:w-[80vw]">
          <img
            src={image.PhoneMockup}
            alt="Mobile App"
            className="w-auto h-auto"
          />
        </div>
      </Col>
    </Row>
  </div>
));

export default HowItWorks;
