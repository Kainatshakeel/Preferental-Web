import React from "react";
import Page1 from "../Components/Page1";
import WorkComponent from "../Components/WorkComponent";
import Benefits from "../Components/Benefits";
import Section4 from "../Components/Section4";
import Footer from "../layout/footer/Footer";

function LandingPage() {
  return (
    <div className="flex flex-col">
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
}

export default LandingPage;
