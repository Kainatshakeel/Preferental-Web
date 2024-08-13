import { createBrowserRouter } from "react-router-dom";
import Nav from "../Components/Nav";
import Page1 from "../Components/Page1";
import Benefits from "../Components/Benefits";
import WorkComponent from "../Components/WorkComponent";
import Section4 from "../Components/Section4";
import Footer from "../layout/footer/Footer";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Page1 />,
  },
  {
    path: "/page1",
    element: <Page1 />,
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
