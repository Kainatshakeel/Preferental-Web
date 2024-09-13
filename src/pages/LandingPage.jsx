import React, { useRef } from "react";
import Page1 from "../Components/Page1";
import Navbar from "../Components/Nav";
import WorkComponent from "../Components/WorkComponent";
import Benefits from "../Components/Benefits";
import Section4 from "../Components/Section4";
import Footer2 from "../layout/footer/Footer2";

const LandingPage = () => {
  const section4Ref = useRef(null);
  const benefitsRef = useRef(null);
  return (
    <div className="flex flex-col bg-[#E2E8F0]">
      <Navbar />{" "}
      <div className="">
        <Page1 />
      </div>
      <div>
        <WorkComponent benefitsRef={benefitsRef} showContinueButton={true} />
      </div>{" "}
      <div ref={benefitsRef}>
        {" "}
        {/* Assign ref to Benefits section */}
        <Benefits section4Ref={section4Ref} showContinueButton={true} />
      </div>
      {/* <div className="">
        <Benefits />
      </div> */}
      <div ref={section4Ref} className="">
        <Section4 />
      </div>
      <div>
        <Footer2 />
      </div>
    </div>
  );
};

export default LandingPage;
