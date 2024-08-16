import { createBrowserRouter } from "react-router-dom";

import Page1 from "../Components/Page1";
import Benefits from "../Components/Benefits";
import WorkComponent from "../Components/WorkComponent";
import Section4 from "../Components/Section4";
import Footer from "../layout/footer/Footer";
import LandingPage from "../pages/LandingPage";
import App from "../App";
import Login from "../pages/login/Login";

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
    path: "/login",
    element: <Login />,
  },

  {
    path: "/work",
    element: <WorkComponent />,
  },
  {
    path: "/benefits",
    element: <Benefits />,
  },
  {
    path: "/section4",
    element: <Section4 />,
  },
  {
    path: "/footer",
    element: <Footer />,
  },
]);

export default router;
