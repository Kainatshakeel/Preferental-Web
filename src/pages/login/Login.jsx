import React, { useState } from "react";
import { Button, Checkbox, Form, Input } from "antd";
import { GoogleOutlined, AppleFilled } from "@ant-design/icons";
//import AppleIcon from "@material-ui/icons/Apple";
import { image } from "../../assets/image";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex h-screen">
      {/* Left side  */}
      <div className="flex-1 bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
        <div className="text-white text-4xl font-bold">
          <div>
            <img
              src={image.LogoWhite}
              alt="Preferental"
              className="w-[260px] sm:w-[150px] pl-10 h-[120px] lg:w-[400px]"
            />
          </div>
        </div>
      </div>
      {/* right side */}
      <div className="flex-1 flex items-center justify-center bg-gradient-to-b  from-[#E2E8F0] to-[#FFFFFF]">
        <div className="w-96 bg-white p-8 rounded-lg shadow-lg">
          {/* Toggle switch */}
          <div className="bg-gray-100 p-1 rounded-full mb-6 flex justify-between">
            <button
              className={`w-1/2 text-center py-2 rounded-full  transition-colors duration-300 ${
                isLogin
                  ? "bg-white border border-blue-400 text-blue-500"
                  : "text-gray-500"
              }`}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button
              className={`w-1/2 text-center py-2 outline-2 rounded-full transition-colors duration-300 ${
                !isLogin
                  ? "bg-white border border-blue-400 text-blue-500"
                  : "text-gray-500"
              }`}
              onClick={() => setIsLogin(false)}
            >
              Register
            </button>
          </div>

          {isLogin ? (
            <Form name="login" initialValues={{ remember: true }}>
              <Form.Item
                name="email"
                className="mb-4"
                rules={[
                  { required: true, message: "Please input your Email!" },
                ]}
              >
                <Input
                  placeholder="Email Address"
                  className="h-12 rounded-lg border border-gray-300 px-4"
                />
              </Form.Item>

              <Form.Item
                name="password"
                rules={[
                  { required: true, message: "Please input your Password!" },
                ]}
              >
                <Input.Password
                  className=" h-12 rounded-lg "
                  placeholder="Password"
                />
              </Form.Item>

              <div className="flex justify-between items-center mb-4">
                <Form.Item
                  name="remember"
                  valuePropName="unchecked"
                  className="border border-blue-400"
                  noStyle
                >
                  <Checkbox>Remember me</Checkbox>
                </Form.Item>
                <a href="#" className="text-blue-500 hover:underline">
                  Forgot Password?
                </a>
              </div>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  className="w-full h-12 rounded-lg bg-gradient-to-r   from-blue-500 to-cyan-500 border-none"
                >
                  Login
                </Button>
              </Form.Item>

              <div className="text-center text-gray-500  flex flex-col-3 my-4">
                {/* <p className=""> Or login with</p> */}
                <hr
                  className="m-auto"
                  style={{ borderTop: "1px solid #d9d9d9", width: "96px" }}
                />
                or login with
                <hr
                  className="m-auto"
                  style={{ borderTop: "1px solid #d9d9d9", width: "96px" }}
                />{" "}
              </div>

              <div className="flex justify-center gap-4 mb-4">
                <Button
                  shape="round"
                  icon={<GoogleOutlined />}
                  className="w-full h-14"
                >
                  Google
                </Button>
                <Button
                  shape="round"
                  icon={<AppleFilled />}
                  className="w-full h-14"
                >
                  Apple
                </Button>
              </div>
            </Form>
          ) : (
            <Form name="register" initialValues={{ remember: true }}>
              <Form.Item className="mb-4">
                <Input
                  placeholder="Landlord"
                  className="h-16 rounded-lg text-center  border border-gray-300 px-4"
                />
              </Form.Item>

              <Form.Item>
                <Input
                  className=" h-16 rounded-lg text-center"
                  placeholder="Tenant"
                />
              </Form.Item>
              <Form.Item>
                <Input
                  className=" h-16 rounded-lg text-center"
                  placeholder="Agent"
                />
              </Form.Item>
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  className="w-full h-12 rounded-lg bg-gradient-to-r   from-blue-500 to-cyan-500 border-none"
                >
                  Countiue
                </Button>
              </Form.Item>
            </Form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
