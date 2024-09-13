import { Layout } from "antd";
import Header from "../layout/header/Header";
import Sidebar from "../layout/sidebar/Sidebar";
import Footer from "../pages/footeradminpanel/Footer";

const { Content } = Layout;

const AppLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen">
      <Layout className="flex min-h-screen">
        {/* Sidebar */}
        <Layout.Sider className="hidden md:block h-full">
          <Sidebar />
        </Layout.Sider>

        {/* Main Layout */}
        <Layout className="flex flex-col flex-grow">
          {/* Header */}
          <Header />

          {/* Main Content */}
          <Content className="ml-6 mr-2 mt-16 lg:ml-6 xl:ml-6 2xl:ml-8 3xl:ml-8  flex-grow">
            {/* Adjust margin to account for sidebar */}
            {children}
          </Content>
        </Layout>
      </Layout>

      {/* Footer outside of Layout */}
      <Footer className="absolute bottom-0 w-full" />
    </div>
  );
};

export default AppLayout;
