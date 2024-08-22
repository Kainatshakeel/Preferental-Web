import React, { useState } from "react";
import Page1 from "../Components/Page1";
import Navbar from "../Components/Nav";
import WorkComponent from "../Components/WorkComponent";
import Benefits from "../Components/Benefits";
import Section4 from "../Components/Section4";
import Footer from "../layout/footer/Footer";

const LandingPage = () => {
  //state to hold the refs
  const [sectionRefs, setRefs] = useState({});

  // const workRef = useRef(null);
  // const benefitsRef = useRef(null);

  // useImperativeHandle(ref, () => ({
  //   scrollToSection: (section) => {
  //     const refs = {
  //       work: workRef,
  //       benefits: benefitsRef,
  //     };
  //     refs[section]?.current?.scrollIntoView({ behavior: "smooth" });
  //   },
  // }));

  return (
    <div className="flex flex-col bg-[#E2E8F0]">
      <Navbar />
      <div>
        {" "}
        <Page1 />
      </div>
      <div>
        <WorkComponent />
      </div>{" "}
      <div className="">
        <Benefits />
      </div>
      <div className="">
        <Section4 />
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default LandingPage;
