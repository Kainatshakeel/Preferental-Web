import React, { useRef, forwardRef, useImperativeHandle } from "react";
import Page1 from "../Components/Page1";
import WorkComponent from "../Components/WorkComponent";
import Benefits from "../Components/Benefits";
import Section4 from "../Components/Section4";
import Footer from "../layout/footer/Footer";

const LandingPage = forwardRef((props, ref) => {
  const workRef = useRef(null);
  const benefitsRef = useRef(null);

  useImperativeHandle(ref, () => ({
    scrollToSection: (section) => {
      const refs = {
        work: workRef,
        benefits: benefitsRef,
      };
      refs[section]?.current?.scrollIntoView({ behavior: "smooth" });
    },
  }));

  return (
    <div className="flex flex-col">
      <div>
        {" "}
        <Page1 />
      </div>
      <div>
        <WorkComponent ref={workRef} />
      </div>{" "}
      <div className="">
        <Benefits ref={benefitsRef} />
      </div>
      <div className="">
        <Section4 />
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
});

export default LandingPage;
