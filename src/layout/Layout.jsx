import { Layout } from "antd";
import Header from "./header/Header";
import Sidebar from "./sidebar/Sidebar";
import Footer from "./footer/Footer";

const { Content } = Layout;

const AppLayout = ({ children }) => {
  return (
    <div className="flex justify-between min-h-screen">
      <Layout className="flex min-h-screen">
        {/* Sidebar */}
        <Layout.Sider
          theme="light"
          // className=" h-4/5"
        >
          <Sidebar />
        </Layout.Sider>

        {/* Main Layout */}
        <Layout className="flex flex-col">
          {/* Header */}
          <Header />

          {/* Main Content */}
          <Content className=" ml-4 mr-2 flex-grow">
            {/* Adjust margin to account for sidebar */}
            {children}
          </Content>
          {/* <Footer /> */}
        </Layout>
      </Layout>
    </div>
  );
};

export default AppLayout;
