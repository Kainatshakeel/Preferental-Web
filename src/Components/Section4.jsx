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
    className="bg-gradient-to-b from-[#2BBDF2] to-[#1F99FA] h-full w-full lg:h-screen sm:p-8 m-auto sm:h-full lg:px-20 "
  >
    <Row
      gutter={[32, 32]}
      className="flex justify-center md:justify-center items-start flex-wrap p-5  h-full text-center"
    >
      <Col
        xs={24}
        sm={24}
        md={15}
        lg={12}
        xl={11}
        className="flex flex-col mb-auto justify-center md: sm:my-3 sm:m-5 lg:text-left"
      >
        <div className="text-white w-[85vw] lg:w-[40vw] md:w-[48vw] md:justify-center ml-4 flex justify-center flex-col sm:space-y-1">
          <h2
            className="text-4xl mt-8 ml-2 items-center font-bold mb-2 sm:text-4xl"
            style={{ color: "#FFF400" }}
          >
            Get the Preferental App
          </h2>
          <p className="text-xl font-semibold lg:text-xl ml-2 ">
            Manage tenant screenings on the go with our mobile app, available on
            both Apple and Google Play stores.
          </p>
        </div>

        <div className="flex flex-col  items-center sm:flex-row  sm:items-start mt-5 ml-5 w-auto">
          {" "}
          <div className="flex justify-center sm:block">
            <img
              src={image.QRcode}
              alt="QR Code"
              className="w-full ml-2 hidden lg:block sm:w-auto h-[120px] sm:h-[100px] lg:w-full lg:h-[150px]"
            />
          </div>
          <div className="bg-white  hidden lg:block sm:ml-5  ml-2 sm:w-[2px] h-[100px] lg:h-[150px]"></div>
          <div className="flex flex-row -mt-1 sm:flex-col md:flex-col gap-5  h-auto w-auto">
            <Button
              type="link"
              className="p-1 w-[165px]  sm:w-[210px] h-[70px] lg:w-[250px] md:w-[200px] "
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
              // className=" w-[100%] sm:w-[50%] sm:mx-4 lg:w-[45%]"
              className="p-0  w-[150px] sm:w-[190px] h-[70px] lg:w-[250px] md:w-[200px]"
              href="#"
            >
              <img
                src={image.Image2}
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
        md={13}
        lg={10}
        xl={10}
        className="flex justify-center ml-6  m-auto lg:mt-6 sm:mt-0 w-auto h-auto "
      >
        <div className="w-[100%] sm:w-[80vw] h-[100%] md:h-[75vh] lg:h-[85vh] lg:mt-6 md:w-[50vw] lg:w-[50vw]">
          <img
            src={image.PhoneMockup}
            alt="Mobile App"
            className="w-full h-full "
          />
        </div>
      </Col>
    </Row>
  </div>
));

export default HowItWorks;

{
  /* <div className="flex flex-col sm:flex-row mt-5 ml-8 bg-red w-full h-full">
          <div className="flex justify-center w-auto  sm:block">
            <img
              src={image.QRcode}
              alt="QR Code"
              className="w-full hidden md:block sm:w-auto h-[120px] sm:h-[100px] lg:w-full lg:h-[150px]"
            />
          </div>
          <div className="bg-white hidden sm:block sm:ml-5 sm:w-[2px] h-[100px] lg:h-[150px]"></div>
          <div className="flex flex-row sm:flex-col border-2 border-white w-[100%] sm:w-[80%] lg:w-[70%] lg:space-y-7">
            <button
              type="link"
              className="w-[100%] sm:w-[70%] sm:mb-4 sm:mx-4 lg:w-[45%] "
              href="#"
            >
              <img src={image.Image1} alt="Google Play" className="w-auto" />
            </button>
            <button
              type="link"
              className="w-[100%] sm:w-[50%] sm:mx-4 lg:w-[45%]"
              href="#"
            >
              <img src={image.Image2} alt="Google Play" className="w-auto" />
            </button>
          </div>

        </div> */
}
