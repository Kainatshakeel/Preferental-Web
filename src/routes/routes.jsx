import { createBrowserRouter } from "react-router-dom";
import Nav from "../Components/Nav";
import Page1 from "../Components/Page1";
import Benefits from "../Components/Benefits";
import WorkComponent from "../Components/WorkComponent";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Nav />,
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
]);

export default router;
