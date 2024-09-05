import React from "react";
import WorkComponent from "./WorkComponent";
import Footer from "../layout/footer/Footer";
function HowItWorks() {
  return (
    <>
      <WorkComponent showContinueButton={false} />
      <Footer />
    </>
  );
}

export default HowItWorks;
