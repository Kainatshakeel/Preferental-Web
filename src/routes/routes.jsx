import { createBrowserRouter } from "react-router-dom";

import Page1 from "../Components/Page1";
import Benefits from "../Components/Benefits";
import WorkComponent from "../Components/WorkComponent";
import Section4 from "../Components/Section4";
import Footer from "../layout/footer/Footer";
import LandingPage from "../pages/LandingPage";
import Login from "../pages/login/Login";
import Register from "../pages/Register";
import AppLayout from "../pages/Layout";
import Dashboard from "../pages/Dashboard/Dashboard";
import Report from "../pages/Report/Report";
import Table from "../pages/Report/Report";
import ScreeningSummary from "../pages/Screening/ScreeningSummary";
// import Table from "../pages/Report/Report";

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
    path: "/register",
    element: <Register />,
  },

  {
    path: "/how-it-works",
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
  {
    path: "/dashboard",
    element: (
      <AppLayout>
        <Dashboard />
      </AppLayout>
    ),
  },
  {
    path: "/report",
    element: (
      <AppLayout>
        <Table />
      </AppLayout>
    ),
  },
  {
    path: "/payment",
    element: (
      <AppLayout>
        <ScreeningSummary />
      </AppLayout>
    ),
  },
]);

export default router;
