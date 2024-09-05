import { createBrowserRouter } from "react-router-dom";

import Page1 from "../Components/Page1";
import Benefits from "../Components/Benefits";
import WorkComponent from "../Components/WorkComponent";
import Section4 from "../Components/Section4";
import Footer from "../layout/footer/Footer";
import LandingPage from "../pages/LandingPage";
import Login from "../pages/login/Login";
import Register from "../pages/Register";
import HowItWorks from "../Components/HowItWorks";
import Features from "../Components/Features";
import Footer2 from "../layout/footer/Footer2";
import Form from "../pages/login/Form";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/page1",
    element: <Page1 />,
  },
  {
    path: "/footer2",
    element: <Footer2 />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },

  {
    path: "/works",
    element: <WorkComponent />,
  },
  {
    path: "/how-it-works",
    element: <HowItWorks />,
  },
  {
    path: "/benefits-features",
    element: <Benefits />,
  },
  {
    path: "/benefits",
    element: <Features />,
  },
  {
    path: "/section4",
    element: <Section4 />,
  },
  {
    path: "/footer",
    element: <Footer />,
  },
  {
    path: "/form",
    element: <Form />,
  },
]);

export default router;
